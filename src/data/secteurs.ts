/**
 * secteurs.ts
 *
 * 1. FORMATS : catalogue de tous les formats Loooper! (une seule fois)
 * 2. PROJETS : catalogue de tous les projets du carrousel (une seule fois)
 * 3. secteurs : les pages « secteur », qui piochent dans les catalogues par id
 *
 * Pour ajouter un format ou un projet : ajoute-le dans son catalogue, puis
 * ajoute son id dans `formats` / `projets` du secteur voulu.
 * Pour ajouter un secteur : ajoute un objet dans `secteurs`, la page,
 * le footer et le JSON-LD se mettent à jour tout seuls.
 */

export type Couleur = 'orange' | 'purple' | 'blue';
export type Etoiles = 'Purple' | 'Blue' | 'Yellow';
export type Bandeau = 'Blue' | 'Orange' | 'Purple';

export type FormatId =
  | 'escape'
  | 'quiz'
  | 'geocaching'
  | 'jeu-societe'
  | 'jeu-video'
  | 'mini-jeu'
  | 'histoire-interactive';

export interface Format {
  titre: string;
  img: string;
  alt: string;
  modal: string;
  aria: string;
  texte: string;
}

export const FORMATS: Record<FormatId, Format> = {
  escape: {
    titre: 'Escape game',
    img: '/img/long-card/escape.jpg',
    alt: 'Écran d’un escape game numérique présentant une scène de crime',
    modal: 'modal-escape-game',
    aria: 'En savoir plus sur les escape games',
    texte:
      'Développez <b>la coopération, la communication et l’entraide</b>. Unissez <b>vos forces</b> pour atteindre un objectif commun.',
  },
  quiz: {
    titre: 'Quiz',
    img: '/img/long-card/cart-cartel.jpg',
    alt: 'Écran du quiz Cartes & Cartels',
    modal: 'modal-quiz',
    aria: 'En savoir plus sur le quiz',
    texte:
      'Testez vos <b>connaissances</b>, enrichissez-les avec de <b>nouveaux savoirs</b> et stimulez la <b>compétition bienveillante</b> entre participantes et participants.',
  },
  geocaching: {
    titre: 'Géocaching',
    img: '/img/long-card/geocaching.jpg',
    alt: 'Écran d’une carte de Bordeaux avec plusieurs points de repère, illustrant un géocaching',
    modal: 'modal-geocaching',
    aria: 'En savoir plus sur le géocaching',
    texte:
      'Partez <b>à plusieurs</b> à la découverte d’un lieu, résolvez <b>des énigmes</b> sur le terrain et vivez l’aventure ensemble.',
  },
  'jeu-societe': {
    titre: 'Jeu de société',
    img: '/img/long-card/biker.jpg',
    alt: 'Personnes jouant au jeu de société Bikers au Grand cœur',
    modal: 'modal-jeu-societe',
    aria: 'En savoir plus sur le jeu de société',
    texte:
      'Utilisez <b>des mécaniques ludiques</b>, favorisez <b>les échanges</b> et engagez <b>la discussion</b> sur diverses thématiques.',
  },
  'jeu-video': {
    titre: 'Jeu vidéo',
    img: '/img/long-card/game.jpg',
    alt: 'Écran du jeu vidéo Zemblanité',
    modal: 'modal-jeu-video',
    aria: 'En savoir plus sur les jeux vidéo',
    texte:
      'Plongez dans un univers où chaque action entraîne des <b>conséquences</b>. Expérimentez et comprenez <b>les enjeux</b> d’un sujet en jouant.',
  },
  'mini-jeu': {
    titre: 'Mini-jeu',
    img: '/img/long-card/mini-jeu.jpg',
    alt: 'Écran d’un mini-jeu web posant une question vrai ou faux',
    modal: 'modal-mini-jeu',
    aria: 'En savoir plus sur les mini-jeux',
    texte:
      'Captez <b>l’attention</b>, divertissez et <b>dynamisez</b> un site internet, une application ou un support de communication.',
  },
  'histoire-interactive': {
    titre: 'Histoire interactive',
    img: '/img/long-card/story.jpg',
    alt: 'Écran d’un choix dans une histoire interactive',
    modal: 'modal-histoire-interactive',
    aria: 'En savoir plus sur l’histoire interactive',
    texte:
      'Entrez dans la peau d’un personnage, faites <b>des choix décisifs</b>, ressentez <b>ses dilemmes</b> et développez <b>une connexion</b> avec un message.',
  },
};

export type ProjetId =
  | 'zizanie'
  | 'cartes-cartels'
  | 'bikers'
  | 'coop-cook'
  | 'save-seamulator'
  | 'zemblanite'
  | 'koti-fight'
  | 'scratch';

export interface Projet {
  titre: string;
  type: string;
  points: string[];
  img: string;
  alt: string;
  modal: string;
}

export const PROJETS: Record<ProjetId, Projet> = {
  'save-seamulator': {
    titre: 'Save Seamulator',
    type: 'Jeu vidéo | Association',
    points: [
      '<b>Le jeu vidéo</b> pour partager la magie de <b>l’océan</b>',
      'Tester pour <b>comprendre</b> l’impact des activités humaines sur <b>la biodiversité marine</b>',
    ],
    img: '/img/card/saveSeamulator.jpg',
    alt: 'Image du jeu vidéo Save Seamulator',
    modal: 'modal-save-seamulator',
  },
  zizanie: {
    titre: 'La Zizanie',
    type: 'Expérience interactive | MUSBA',
    points: [
      '<b>L’expérience interactive</b> où s’affrontent paysages et animaux',
      'Défendre <b>son équipe</b> à travers des questions sur <b>les tableaux</b> qui nous entourent',
    ],
    img: '/img/card/zizanie.jpg',
    alt: 'Image du quiz interactif La Zizanie',
    modal: 'modal-zizanie',
  },
  bikers: {
    titre: 'Bikers au Grand cœur',
    type: 'Jeu de société | Association',
    points: [
      '<b>Le jeu de société</b> pour permettre à toutes et à tous de parler <b>du harcèlement</b>',
      'À imprimer, découper, mettre en place et jouer <b>chez soi</b>',
    ],
    img: '/img/card/biker.jpg',
    alt: 'Image du jeu de société Bikers au Grand cœur',
    modal: 'modal-bikers',
  },
  'coop-cook': {
    titre: 'Coop’Cook',
    type: 'Jeu vidéo multijoueur',
    points: [
      '<b>Le jeu vidéo</b> pour cuisiner à <b>deux</b>',
      'Apprendre des recettes <b>équilibrées</b> tout en <b>s’amusant</b>',
    ],
    img: '/img/card/coopCook.jpg',
    alt: 'Image du jeu vidéo Coop’Cook',
    modal: 'modal-coop-cook',
  },
  'cartes-cartels': {
    titre: 'Cartes & Cartels',
    type: 'Quiz | MUSBA',
    points: [
      '<b>Le quiz</b> pour se défier entre amis',
      'Tout savoir sur <b>les cartels des œuvres</b> du MUSBA',
    ],
    img: '/img/card/cartesCartels.jpg',
    alt: 'Image du quiz Cartes & Cartels',
    modal: 'modal-cartes-cartels',
  },
  'koti-fight': {
    titre: 'Koti’Fight',
    type: 'Média ludique | Maquette',
    points: [
      'L’appli pour démêler <b>le vrai du faux</b>',
      'Défendre <b>son équipe</b> chaque jour',
    ],
    img: '/img/card/kotiFight.jpg',
    alt: 'Image du média ludique Koti’Fight',
    modal: 'modal-koti-fight',
  },
  zemblanite: {
    titre: 'Zemblanité',
    type: 'Jeu vidéo',
    points: [
      '<b>Le jeu vidéo</b> pour empêcher la fin du monde',
      '<b>Mourir et recommencer</b> pour démêler <b>les énigmes</b> de la survie de l’humanité',
    ],
    img: '/img/card/zemblanite.jpg',
    alt: 'Image du jeu vidéo Zemblanité',
    modal: 'modal-zemblanite',
  },
  scratch: {
    titre: 'Atelier Scratch',
    type: 'Atelier | Collège/Lycée',
    points: [
      '<b>Accompagnement</b> de collégiennes et collégiens pour la création d’un <b>serious game</b>',
      '<b>Apprendre et sensibiliser</b> sur <b>la protection</b> de la biodiversité marine',
    ],
    img: '/img/card/scratch.jpg',
    alt: 'Image des ateliers sur Scratch',
    modal: 'modal-scratch',
  },
};

export interface Besoin {
  titre: string;
  texte: string;
  couleur: Couleur;
  lien: { href: string; label: string };
}

export interface Avis {
  texte: string;
  auteur: string;
}

export interface Secteur {
  /** URL : https://loooper.fr/secteur/<slug>/ */
  slug: string;
  nav: string;
  title: string;
  description: string;
  h1: { avant: string; mots: string[]; apres: string };
  introTitre: string;
  intro: string;
  cta: string;
  illustration: { img: string; etoiles: Etoiles };
  bandeau: Bandeau;
  besoins: Besoin[];
  formats: { id: FormatId; texte?: string }[];
  projets: ProjetId[];
  chiffre?: { valeur: string; texte: string };
  avis?: Avis[];
  faq: { q: string; a: string }[];
}

export const secteurs: Secteur[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'musees-patrimoine',
    nav: 'Musées et patrimoine',
    title: 'Jeux interactifs pour musées et patrimoine',
    description:
      'Vos collections méritent d’être jouées, pas seulement regardées. À Bordeaux, nous créons des quiz, enquêtes et jeux sur mesure pour les musées et les établissements culturels.',
    h1: {
      avant: 'Loooper! c’est des ',
      mots: ['jeux', 'interactifs'],
      apres: ' pour les musées',
    },
    introTitre: 'Et si vos <b>collections</b> devenaient un terrain de jeu&nbsp;?',
    intro:
      'Chaque collection est riche, mais pas toujours facile d’accès. Chez <b>Loooper!</b>, nous transformons <b>vos œuvres, vos récits et vos savoirs</b> en <b>expériences interactives</b> qui donnent envie d’observer, de chercher et de comprendre. Les visiteuses et visiteurs deviennent <b>actrices et acteurs de leur visite</b>. Chaque expérience est pensée <b>accessible, inclusive et éco-conçue</b>.',
    cta: 'Parler de mon musée',
    illustration: { img: '/svg/neonVertion/art.svg', etoiles: 'Blue' },
    bandeau: 'Blue',
    besoins: [
      {
        titre: 'Valoriser vos collections',
        texte:
          'Quiz, enquêtes, jeux de cartes, jeux de piste ou autres&nbsp;: le public regarde les œuvres avec <b>plus d’intérêt et retient davantage.</b>',
        couleur: 'orange',
        lien: { href: '/apprendre-ludique/', label: 'Apprendre avec le ludique' },
      },
      {
        titre: 'Accueillir tous les publics',
        texte:
          'Familles, groupes scolaires, adultes ou plus jeunes&nbsp;: nous adaptons <b>les niveaux, les formats et l’accessibilité</b> (contrastes, lecture, sons) pour que chacune et chacun trouve sa place durant la visite.',
        couleur: 'purple',
        lien: { href: '/accueillir-tous-publics/', label: 'Accueillir tous les publics' },
      },
      {
        titre: 'Prolonger la visite',
        texte:
          'Sur borne, sur smartphone ou en version papier&nbsp;: le jeu peut <b>prendre vie dans les salles</b>, pendant un atelier ou une fois la visite terminée.',
        couleur: 'blue',
        lien: { href: '/communiquer-autrement/', label: 'Communiquer autrement' },
      },
    ],
    formats: [
      {
        id: 'quiz',
        texte:
          'Transformez <b>vos collections</b> en défi&nbsp;: le public observe, compare et <b>retient</b>, sans que la médiation ne devienne trop scolaire.',
      },
      {
        id: 'geocaching',
        texte:
          'Faites explorer <b>des salles ou des endroits</b> grâce à des énigmes&nbsp;: un parcours qui prolonge <b>la visite</b> au-delà des murs.',
      },
      {
        id: 'jeu-societe',
        texte:
          'Rassemblez tout le monde autour d’un plateau inspiré <b>de vos intérêts</b>&nbsp;: on joue, on échange et on <b>apprend sans même s’en rendre compte</b>.',
      },
    ],
    projets: ['zizanie', 'cartes-cartels'],

    chiffre: {
      valeur: '300',
      texte: 'groupes et familles ont découvert des œuvres par le jeu',
    },
    faq: [
      {
        q: 'Combien de temps faut-il pour créer un jeu pour un musée ?',
        a: 'Cela <b>dépend du format</b> : un quiz interactif ne demande pas le même temps qu’un jeu de société ou qu’une application complète. Nos projets ont été réalisés en <b>2 à 11 semaines</b> selon le format et le périmètre. Après un premier échange sur vos objectifs, votre public et votre calendrier, nous vous proposons un planning réaliste.',
      },
      {
        q: 'Peut-on jouer dans un musée sans écran ?',
        a: 'Oui. Nous concevons aussi des <b>jeux de société, des carnets d’enquête et des dispositifs phygitaux</b>. Le numérique n’est jamais une obligation : nous choisissons le support le plus adapté à votre lieu et à votre public.',
      },
      {
        q: 'Travaillez-vous avec les petites structures culturelles ?',
        a: 'Oui. Nous avons travaillé avec le MUSBA et des associations. Chaque proposition est <b>adaptée à vos moyens</b> : présentez-nous votre projet et nous construisons une réponse sur mesure.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'ecoles-education',
    nav: 'Écoles et éducation',
    title: 'Ateliers, serious game et outils interactifs pour établissements scolaires',
    description:
      'Et si vos élèves apprenaient en s’amusant ? Ateliers de serious game et jeux pédagogiques sur mesure pour établissements scolaires, à Bordeaux.',
    h1: {
      avant: 'Loooper! c’est ',
      mots: ['apprendre', 'avec', 'le', 'ludique'],
      apres: ' pour vos élèves',
    },
    introTitre:
      'Faire <b>apprendre</b> à vos élèves avec le ludique, ou mieux, leur faire <b>créer leur propre jeu</b>&nbsp;?',
    intro:
      'Les élèves retiennent mieux en jouant, et encore mieux en créant. Nous pouvons proposer <b>des ateliers serious game</b> où les élèves conçoivent leur propre jeu (vidéo ou physique). Nous pouvons également concevoir <b>des outils pédagogiques ludiques</b> à partir de vos contenus pour <b>accompagner vos séquences</b>. Chaque expérience est pensée <b>accessible, inclusive et éco-conçue</b>.',
    cta: 'Parler de ma classe',
    illustration: { img: '/svg/neonVertion/learn.svg', etoiles: 'Purple' },
    bandeau: 'Purple',
    besoins: [
      {
        titre: 'Faire créer plutôt que subir',
        texte:
          '<b>Atelier de création de jeu vidéo ou de jeu de société</b>&nbsp;: les élèves travaillent en équipe, imaginent un scénario, testent et présentent leur projet.',
        couleur: 'orange',
        lien: { href: '/apprendre-ludique/', label: 'Apprendre avec le ludique' },
      },
      {
        titre: 'Aborder les sujets qui comptent',
        texte:
          'Environnement, santé, citoyenneté, numérique… le jeu ouvre <b>la discussion</b> plus facilement qu’un cours magistral et laisse chaque élève prendre la parole.',
        couleur: 'purple',
        lien: { href: '/sensibiliser-reflechir/', label: 'Sensibiliser et faire réfléchir' },
      },
      {
        titre: 'Des outils prêts à l’emploi',
        texte:
          '<b>Jeux pédagogiques</b> construits à partir de vos contenus et de vos programmes, utilisables en classe, en atelier ou en autonomie.',
        couleur: 'blue',
        lien: { href: '/former-efficacement/', label: 'Former efficacement' },
      },
    ],
    formats: [
      {
        id: 'quiz',
        texte:
          'Révisez, découvrez ou évaluez autrement&nbsp;: <b>un quiz interactif</b> relance l’attention et favorise <b>l’entraide</b> en classe.',
      },
      {
        id: 'escape',
        texte:
          'Lancez <b>une enquête collective</b> autour d’une notion du programme&nbsp;: les élèves <b>coopèrent</b> pour résoudre les énigmes.',
      },
      {
        id: 'jeu-video',
        texte:
          'Faites <b>jouer ou créer</b> un jeu vidéo à vos élèves&nbsp;: ils expérimentent, testent et comprennent <b>les enjeux d’un sujet</b>.',
      },
    ],
    projets: ['scratch', 'save-seamulator', 'bikers'],
    chiffre: {
      valeur: '150',
      texte: 'élèves accompagnés dans la création de serious games',
    },
    avis: [
      {
        texte:
          'Le trio de Loooper! forme une équipe parfaite pour accompagner dans la création de serious game et ludifier le travail en atelier auprès du public. Sérieux et aidants, ils proposent une expérience sur mesure par rapport à la demande client […]',
        auteur:
          'Thomas Brunel de Montméjan, professeur à l’IUT Bordeaux Montaigne et chercheur associé au laboratoire MICA',
      },
      {
        texte:
          '[…] Leur projet est très bien structuré, tout comme leurs séances. Ils sont à l’aise devant les élèves et se rendent disponibles à tout moment. Leurs ateliers jeux vidéo ont été une vraie chance pour les élèves qui ont adoré ce projet.',
        auteur: 'Léa Roger, enseignante de SVT au collège Pablo Néruda',
      },
    ],
    faq: [
      {
        q: 'À quels niveaux s’adressent vos ateliers ?',
        a: 'Nous avons déjà accompagné des élèves de <b>collège et de lycée</b>. Les ateliers peuvent s’adapter au contenu, à la durée et à la difficulté selon le niveau et le programme.',
      },
      {
        q: 'Faut-il du matériel ou des compétences techniques pour les ateliers ?',
        a: '<b>Aucune compétence</b> en création de jeu n’est nécessaire côté équipe pédagogique ; des connaissances dans la thématique abordée sont appréciables. Nous définissons ensemble le matériel utile (salle, ordinateurs…) avant l’atelier.',
      },
      {
        q: 'Peut-on créer un support pédagogique relié à un projet de classe ou de matière ?',
        a: 'Oui. Nous partons de <b>vos objectifs pédagogiques</b> (matière, compétences, projet d’établissement) pour construire un outil interactif et ludique qui s’intègre à votre progression.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'entreprises-rse',
    nav: 'Entreprises et RSE',
    title: 'Jeu de sensibilisation et outils de cohésion pour entreprises',
    description:
      'La RSE, les séminaires, la cohésion d’équipe : pourquoi ne pas tout faire en s’amusant ? Nous créons à Bordeaux des jeux sur mesure pour que vos équipes s’approprient vos enjeux.',
    h1: {
      avant: 'Loooper! c’est des ',
      mots: ['ateliers', 'ludiques'],
      apres: ' pour vos équipes',
    },
    introTitre:
      'Des <b>ateliers ludiques</b> qui créent du lien entre collaboratrices et collaborateurs ? Une <b>démarche RSE</b> que vos équipes vont vraiment s’approprier&nbsp;?',
    intro:
      'Un livret ne se lit qu’une fois. Un jeu se discute et se rejoue. Chez <b>Loooper!</b>, nous transformons <b>vos enjeux</b> en <b>expériences collectives</b> qui font passer des messages et <b>créent du lien entre collègues</b>. Chaque expérience est pensée <b>accessible, inclusive et éco-conçue</b>.',
    cta: 'Parler de mon entreprise',
    illustration: { img: '/svg/neonVertion/team.svg', etoiles: 'Blue' },
    bandeau: 'Orange',
    besoins: [
      {
        titre: 'Renforcer la cohésion d’équipe',
        texte:
          'Séminaires, journées d’intégration, temps forts internes&nbsp;: des <b>formats coopératifs</b> pour créer du lien entre les services.',
        couleur: 'orange',
        lien: { href: '/renforcer-cohesion/', label: 'Renforcer la cohésion' },
      },
      {
        titre: 'Sensibiliser à des enjeux',
        texte:
          'RSE, écologie, diversité, éthique, sécurité… un <b>jeu de société</b> ou un <b>serious game</b> rend ces sujets concrets et facilite l’échange dans une équipe.',
        couleur: 'purple',
        lien: { href: '/sensibiliser-reflechir/', label: 'Sensibiliser et faire réfléchir' },
      },
      {
        titre: 'Former et engager',
        texte:
          'Onboarding, formation interne, communication&nbsp;: nous transformons vos contenus en <b>parcours ludiques</b> qui donnent envie d’aller jusqu’au bout.',
        couleur: 'blue',
        lien: { href: '/former-efficacement/', label: 'Former efficacement' },
      },
    ],
    formats: [
      {
        id: 'escape',
        texte:
          'Faites coopérer vos équipes autour d’<b>un objectif commun</b> et travaillez <b>la communication</b> et <b>l’entraide</b> le temps d’un moment.',
      },
      {
        id: 'quiz',
        texte:
          'Abordez des <b>enjeux</b> sur le ton de <b>la compétition bienveillante</b>&nbsp;: on apprend, on débat, on retient.',
      },
      {
        id: 'jeu-societe',
        texte:
          'Un plateau pour se positionner, débattre et repartir avec <b>des idées concrètes</b>&nbsp;: <b>un jeu de société</b> qui lance la discussion en équipe.',
      },
    ],
    projets: ['bikers', 'zemblanite', 'coop-cook'],
    faq: [
      {
        q: 'Un jeu sur mesure, est-ce adapté à une petite entreprise ?',
        a: 'Oui. Nous adaptons le format (jeu de société, jeu numérique, atelier animé) <b>à la taille de votre équipe et à votre budget</b>.',
      },
      {
        q: 'Peut-on utiliser le jeu en autonomie ?',
        a: 'Nous pouvons concevoir un jeu utilisable <b>en autonomie</b> par vos équipes, avec des règles claires et un livret d’animation, ou prévoir une animation de notre côté selon le projet.',
      },
      {
        q: 'Quels sujets RSE peut-on traiter ?',
        a: 'Environnement, égalité et inclusion, qualité de vie au travail, éthique, sécurité : nous partons de <b>vos objectifs</b> et de <b>votre contexte</b> pour choisir le bon angle.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'tourisme-territoires',
    nav: 'Tourisme et territoires',
    title: 'Expériences ludiques pour lieux touristiques',
    description:
      'Votre public veut participer, pas seulement regarder. Nous créons des expériences interactives et des parcours ludiques pour faire vivre vos sites et vos territoires.',
    h1: {
      avant: 'Loooper! c’est des ',
      mots: ['expériences', 'ludiques'],
      apres: ' pour le tourisme et les territoires',
    },
    introTitre: 'Et si la visite d’un lieu devenait une <b>aventure ludique</b>&nbsp;?',
    intro:
      'Le public ne veut plus seulement regarder&nbsp;: il veut participer. Pour un lieu de visite, un office de tourisme ou tout un territoire, nous créons des <b>expériences, quiz et parcours interactifs</b> qui font découvrir <b>votre patrimoine, vos histoires et vos paysages</b> en jouant. Chaque expérience est pensée <b>accessible, inclusive et éco-conçue</b>.',
    cta: 'Parler de mon site',
    illustration: { img: '/svg/neonVertion/map.svg', etoiles: 'Yellow' },
    bandeau: 'Blue',
    besoins: [
      {
        titre: 'Faire découvrir autrement',
        texte:
          'Jeu de piste, quiz ou jeu numérique&nbsp;: les visiteuses et visiteurs explorent et apprennent <b>à leur rythme</b>, en solo, en famille ou entre amis.',
        couleur: 'orange',
        lien: { href: '/apprendre-ludique/', label: 'Apprendre avec le ludique' },
      },
      {
        titre: 'Séduire les familles',
        texte:
          'Des supports pensés pour que <b>petits et grands</b> jouent ensemble et gardent un souvenir marquant de leur visite.',
        couleur: 'purple',
        lien: { href: '/creer-interaction-sociale/', label: 'Créer de l’interaction' },
      },
      {
        titre: 'Valoriser un territoire',
        texte:
          'Histoire locale, savoir-faire, patrimoine naturel&nbsp;: nous transformons vos contenus en <b>récits jouables</b>, sur place ou à distance.',
        couleur: 'blue',
        lien: { href: '/communiquer-autrement/', label: 'Communiquer autrement' },
      },
    ],
    formats: [
      {
        id: 'geocaching',
        texte:
          'Partez <b>à la découverte d’un lieu</b>&nbsp;: énigmes sur le terrain, points de repère et <b>chasse au trésor</b> pour petits et grands.',
      },
      {
        id: 'escape',
        texte:
          'Plongez votre public dans <b>un scénario</b> lié à votre histoire et vos contenus, à jouer <b>sur écran</b>, sur place ou à distance.',
      },
      {
        id: 'histoire-interactive',
        texte:
          'Faites vivre <b>l’histoire d’un lieu</b> à travers un personnage&nbsp;: chaque personne en visite fait des choix et découvre <b>le patrimoine</b> de l’intérieur.',
      },
    ],
    projets: ['cartes-cartels', 'zizanie'],
    chiffre: {
      valeur: '96',
      texte: 'enfants et parents sont venus jouer et apprendre en famille avec Loooper!',
    },
    faq: [
      {
        q: 'Quel support choisir pour un site touristique ?',
        a: 'Jeu papier, web ou application : <b>vous choisissez en fonction du lieu</b>. Les contraintes du site (réseau, accessibilité, affluence, saisonnalité) sont étudiées dès le départ.',
      },
      {
        q: 'Travaillez-vous avec des offices de tourisme et des collectivités ?',
        a: 'Nous accompagnons des structures culturelles, associatives et éducatives en Nouvelle-Aquitaine et accueillons volontiers les <b>projets touristiques</b>. Contactez-nous avec votre contexte et vos objectifs.',
      },
      {
        q: 'Les jeux sont-ils accessibles à toutes et tous ?',
        a: '<b>L’accessibilité</b> fait partie de notre démarche : lisibilité, contrastes, alternatives au son, rythme de jeu libre. Nous en parlons dès la conception.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'zoos-parcs-animaliers',
    nav: 'Zoos et parcs animaliers',
    title: 'Jeux interactifs pour zoo et parc animalier',
    description:
      'Faites comprendre la biodiversité aux familles et aux scolaires en les faisant jouer. Jeux de piste et quiz sur mesure pour zoos et parcs animaliers.',
    h1: {
      avant: 'Loooper! c’est des ',
      mots: ['jeux', 'interactifs'],
      apres: ' pour les zoos et parcs animaliers',
    },
    introTitre: 'Et si la visite de votre parc devenait une <b>expédition interactive</b>&nbsp;?',
    intro:
      'Observer la biodiversité, c’est déjà beaucoup. La comprendre, c’est encore mieux. Chez <b>Loooper!</b>, nous créons des <b>expériences, quiz et histoires interactives</b> qui font découvrir <b>vos espèces, vos missions de conservation et leurs enjeux</b> à chaque personne en visite, <b>en famille, en groupe scolaire ou entre amis</b>. Chaque expérience est pensée <b>accessible, inclusive et éco-conçue</b>.',
    cta: 'Parler de mon parc',
    illustration: { img: '/svg/neonVertion/animal.svg', etoiles: 'Yellow' },
    bandeau: 'Orange',
    besoins: [
      {
        titre: 'Sensibiliser à la biodiversité',
        texte:
          'Protection des espèces, équilibre des écosystèmes, impact de nos gestes&nbsp;: le jeu rend ces sujets <b>concrets</b> et donne envie d’<b>agir</b> une fois la visite terminée.',
        couleur: 'orange',
        lien: { href: '/sensibiliser-reflechir/', label: 'Sensibiliser et faire réfléchir' },
      },
      {
        titre: 'Séduire les familles et les scolaires',
        texte:
          'Des <b>parcours et des niveaux</b> adaptés aux enfants comme aux adultes. Pour les groupes scolaires, un jeu à utiliser <b>avant, pendant et après</b> la visite.',
        couleur: 'purple',
        lien: { href: '/creer-interaction-sociale/', label: 'Créer de l’interaction' },
      },
      {
        titre: 'Prolonger la visite',
        texte:
          'Sur smartphone, en version papier ou en classe après la sortie&nbsp;: le jeu continue <b>au-delà des allées du parc</b> et fait revenir le public.',
        couleur: 'blue',
        lien: { href: '/communiquer-autrement/', label: 'Communiquer autrement' },
      },
    ],
    formats: [
      {
        id: 'geocaching',
        texte:
          'Faites explorer <b>votre parc</b> grâce à des énigmes et des points de repère&nbsp;: une <b>chasse au trésor</b> qui mène les personnes d’un endroit à l’autre.',
      },
      {
        id: 'quiz',
        texte:
          'Lancez un défi autour <b>de vos contenus</b>&nbsp;: on observe, on se trompe, on découvre et on <b>retient</b>, seul ou en équipe.',
      },
      {
        id: 'histoire-interactive',
        texte:
          'Faites vivre <b>une histoire</b> avec vos contenus&nbsp;: chacun et chacune fait des choix et comprend <b>les enjeux du domaine</b>.',
      },
    ],
    projets: ['save-seamulator', 'zemblanite', 'scratch'],
    chiffre: {
      valeur: '3',
      texte: 'conférences données sur la biodiversité marine',
    },
    faq: [
      {
        q: 'Avez-vous déjà travaillé sur la biodiversité et la protection de la nature ?',
        a: 'Oui. <b>Save Seamulator</b>, créé avec l’association ADE Méditerranée, sensibilise les enfants à la biodiversité marine, et nous avons accompagné des collégiennes et collégiens dans la création d’un serious game sur ce même sujet. Nous adaptons cette approche à vos espèces et à vos messages.',
      },
      {
        q: 'Le jeu doit-il se jouer sur smartphone dans le parc ?',
        a: 'Pas nécessairement. Nous proposons des jeux sur smartphone ou tablette, mais aussi des <b>carnets d’enquête papier et des dispositifs phygitaux</b>. Nous tenons compte du réseau, de l’affluence et de la météo pour choisir le support adapté à votre parc.',
      },
      {
        q: 'Peut-on créer un jeu pour les groupes scolaires en sortie ?',
        a: 'Oui. Nous concevons des parcours et des outils pédagogiques adaptés aux niveaux et aux programmes, utilisables <b>avant, pendant et après la sortie</b>. Nous pouvons également animer des ateliers en classe pour prolonger la visite.',
      },
    ],
  },
];