(function () {
  "use strict";

  var API_URL = window.LOOOPER_ANALYTICS_URL || "https://sitestatloooper.onrender.com/api/collect";
  var SITE = window.LOOOPER_ANALYTICS_SITE || "loooper.fr";
  var CONSENT_KEY = "loooper_cookie_consent";

  // API publique (toujours définie, même si le suivi est désactivé : aucun appel ne plante)
  var api = { search: noop, click: noop, event: noop, onConsentAccepted: noop };
  function noop() {}
  window.looooperTrack = api;

  // --- Exclure tes propres visites : ouvre une fois le site avec ?looooper-ignore
  //     (pour réactiver : ?looooper-track). Pas de suivi en localhost.
  try {
    if (location.search.indexOf("looooper-ignore") > -1) localStorage.setItem("_looop_ignore", "1");
    if (location.search.indexOf("looooper-track") > -1) localStorage.removeItem("_looop_ignore");
    if (localStorage.getItem("_looop_ignore")) return;
  } catch (e) {}
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !window.LOOOPER_ANALYTICS_DEBUG) return;

  // --- Consentement (même clé que loooper-consent.js) : rien n'est envoyé sans "accepted"
  function getConsent() {
    try {
      var raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (Date.now() > data.expires) { localStorage.removeItem(CONSENT_KEY); return null; }
      return data.value; // 'accepted' | 'refused'
    } catch (e) { return null; }
  }

  var memoryFallback = {};
  function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return memoryFallback[key] || null; } }
  function safeSet(key, value) { try { localStorage.setItem(key, value); } catch (e) { memoryFallback[key] = value; } }
  function uuid() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
      var r = (Math.random() * 16) | 0, v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
  function getSessionId() {
    var id = safeGet("_looop_sid");
    if (!id) { id = uuid(); safeSet("_looop_sid", id); }
    return id;
  }
  function cleanPath() {
    var p = location.pathname;
    return p.length > 1 ? p.replace(/\/+$/, "") : p;
  }

  var currentPath = cleanPath();
  var started = false;

  function send(payload, useBeacon) {
    if (getConsent() !== "accepted") return;
    var body = JSON.stringify(Object.assign(
      { site: SITE, sessionId: getSessionId(), path: currentPath, lang: navigator.language },
      payload
    ));
    if (useBeacon && navigator.sendBeacon) {
      navigator.sendBeacon(API_URL, new Blob([body], { type: "application/json" }));
    } else {
      fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: body, keepalive: true }).catch(function () {});
    }
  }

  var firstLoad = true, scrollSent = {};
  function pageview() {
    var p = { type: "pageview" };
    if (firstLoad) { // referrer et UTM = uniquement pour l'arrivée sur le site
      p.referrer = document.referrer;
      var q = new URLSearchParams(location.search), utm = {};
      ["utm_source", "utm_medium", "utm_campaign"].forEach(function (k) { if (q.get(k)) utm[k] = q.get(k); });
      if (Object.keys(utm).length) p.meta = utm;
      firstLoad = false;
    }
    scrollSent = {};
    send(p);
  }

  // --- Durée : temps réellement visible, envoyé une seule fois par tranche
  var visibleSince = null, acc = 0;
  function flushDuration() {
    if (visibleSince) { acc += Date.now() - visibleSince; visibleSince = null; }
    if (acc >= 500) { send({ type: "duration", value: acc }, true); acc = 0; }
  }
  function onRouteChange() {
    var next = cleanPath();
    if (next === currentPath) return; // les changements de #hash (modales) ne comptent pas
    flushDuration();
    currentPath = next;
    if (document.visibilityState === "visible") visibleSince = Date.now();
    pageview();
  }

  function start() {
    if (started) return;
    started = true;
    currentPath = cleanPath();
    if (document.visibilityState === "visible") visibleSince = Date.now();
    pageview();

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") flushDuration(); else visibleSince = Date.now();
    });
    window.addEventListener("pagehide", flushDuration);

    // Navigation sans rechargement (au cas où le site passe un jour en SPA / ClientRouter)
    ["pushState", "replaceState"].forEach(function (fn) {
      var orig = history[fn];
      history[fn] = function () { var r = orig.apply(this, arguments); setTimeout(onRouteChange, 0); return r; };
    });
    window.addEventListener("popstate", onRouteChange);

    // Profondeur de scroll (25 / 50 / 75 / 100 %)
    window.addEventListener("scroll", function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? (window.scrollY / h) * 100 : 100;
      [25, 50, 75, 100].forEach(function (t) {
        if (pct >= t - 1 && !scrollSent[t]) { scrollSent[t] = 1; send({ type: "scroll", label: String(t) }); }
      });
    }, { passive: true });

    // Clics : data-track + liens sortants / mailto / tel / téléchargements (automatique)
    document.addEventListener("click", function (e) {
      var el = e.target.closest("[data-track]");
      if (el) send({ type: "click", label: el.getAttribute("data-track") });
      var a = e.target.closest("a[href]");
      if (!a || el === a) return;
      var href = a.getAttribute("href") || "";
      if (/^mailto:/i.test(href)) send({ type: "click", label: "mailto" });
      else if (/^tel:/i.test(href)) send({ type: "click", label: "tel" });
      else if (a.hostname && a.hostname !== location.hostname) send({ type: "click", label: "sortant:" + a.hostname });
      else if (/\.(pdf|zip|docx?|xlsx?|pptx?|mp4|mp3)$/i.test(a.pathname)) send({ type: "click", label: "download:" + a.pathname.split("/").pop() });
    });

    // Formulaires (le formulaire Netlify recharge la page : on utilise sendBeacon)
    document.addEventListener("submit", function (e) {
      var f = e.target;
      if (!f || !f.querySelector) return;
      var s = f.querySelector('input[type="search"], input[name="q"], input[name="s"], input[name="search"], input[name="query"]');
      if (s && s.value && s.value.trim()) send({ type: "search", label: s.value.trim() }, true);
      else send({ type: "form", label: f.getAttribute("data-track") || f.id || f.getAttribute("name") || "formulaire" }, true);
    }, true);
  }

  api.search = function (q) { if (q && q.trim()) send({ type: "search", label: q.trim() }); };
  api.click = function (label) { if (label) send({ type: "click", label: label }); };
  api.event = function (label) { if (label) send({ type: "event", label: label }); };
  api.onConsentAccepted = start; // appelé par loooper-consent.js au clic sur « Accepter »

  if (getConsent() === "accepted") start();
})();
