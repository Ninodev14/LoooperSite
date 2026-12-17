(function () {
  CMS.registerPreviewStyle(
    'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;700&family=Titan+One&display=swap',
  );
  CMS.registerPreviewStyle('/css/style.min.css');
  CMS.registerPreviewStyle(
    `*, *::before, *::after { cursor: auto !important; }
     a, button { cursor: pointer !important; }
     html, body {     border-top: #ffffff 2px solid; visibility: visible; margin: 0; background-color: var(--backgroundColor); overflow-x: hidden; }`,
    { raw: true },
  );

  const SITE = 'https://loooper.fr';
  const COLOR = '#F6B254';
  const ARROWS = ['orange', 'purple', 'blue'];
  const esc = (v) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

  const isExternal = (href) => {
    try {
      const url = new URL(href, SITE);
      return url.protocol.startsWith('http') && url.hostname.replace(/^www\./, '') !== 'loooper.fr';
    } catch {
      return false;
    }
  };

  const md = new marked.Marked({
    breaks: true,
    renderer: {
      space: ({ raw }) => '<br />'.repeat(Math.max(0, raw.split('\n').length - 3)),
      link({ href, tokens }) {
        const text = this.parser.parseInline(tokens);
        if (!isExternal(href)) return `<a href="${esc(href)}">${text}</a>`;
        return `<a class="external-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${text}<img src="/svg/externePurple.svg" alt="Lien externe" class="external-icon" /></a>`;
      },
    },
  });

  const rich = (text, props = {}) =>
    h('div', { ...props, dangerouslySetInnerHTML: { __html: md.parse(text || '') } });
  const spacing = (size) => h('div', { className: `${size}-spacing` });
  const heading = (text) => text && h('h2', { className: 'h2 white-border black' }, text);

  const Article = createClass({
    render() {
      const data = this.props.entry.get('data').toJS();
      const asset = (path) => (path ? this.props.getAsset(path).toString() : '');

      const figure = (src, alt, legend, props) =>
        h(
          'figure',
          props,
          src && h('img', { src: asset(src), alt: alt || legend || '' }),
          legend && h('figcaption', { className: 'image-legend text-typo i' }, legend),
        );

      const renderBlock = (block, i) => {
        const section = (className, ...children) =>
          h(
            'section',
            { key: i, className: `block ${className}` },
            heading(block.heading),
            ...children,
            spacing('small-medium'),
          );
        const columns = (count) =>
          h(
            'div',
            { className: `columns-grid columns-${count}` },
            rich(block.column1),
            rich(block.column2),
            count === 3 && rich(block.column3),
          );

        switch (block.type) {
          case 'text_single':
            return section('block-text-single', rich(block.text));
          case 'image_text':
            return section(
              `block-image-text position-${block.imagePosition || 'gauche'}`,
              h(
                'div',
                { className: 'block-image-text-inner' },
                figure(block.image, block.imageAlt, block.imageLegend, {
                  className: 'block-image-text-image',
                }),
                rich(block.text, { className: 'block-image-text-content' }),
              ),
            );
          case 'text_two_columns':
            return section('block-two-columns', columns(2));
          case 'text_three_columns':
            return section('block-three-columns', columns(3));
          case 'full_image_text':
            return section(
              'block-full-image',
              figure(block.image, block.imageAlt, block.imageLegend),
              rich(block.text),
            );
          case 'two_images':
            return section(
              'block-two-images',
              h(
                'div',
                { className: 'two-images-grid' },
                figure(block.image1, block.image1Alt, block.image1Legend),
                figure(block.image2, block.image2Alt, block.image2Legend),
              ),
            );
          case 'text_button':
            return section(
              'block-text-button',
              rich(block.text),
              h(
                'div',
                { className: 'block-text-button-wrapper' },
                h(
                  'a',
                  { className: 'text-typo btn-project' },
                  h('span', null, block.buttonLabel || "J'ai un projet !"),
                  h(
                    'div',
                    { className: 'arrow-container' },
                    h('img', { src: '/svg/arrowW.svg', alt: '' }),
                  ),
                ),
              ),
            );
          default:
            return null;
        }
      };

      const blocks = (data.blocks || []).filter(Boolean);
      const faqs = blocks.filter((b) => b.type === 'faq');

      const faqItem = (item, i) =>
        h(
          'div',
          { key: i, className: 'wrapper-faq-container-info-row' },
          h(
            'article',
            { className: 'faq-container-info active' },
            h(
              'div',
              { className: 'faq-header' },
              h(
                'div',
                null,
                h(
                  'div',
                  { className: `faq-arrow faq-arrow-${ARROWS[i % 3]}` },
                  h('div', { className: 'faq-arrow-1' }),
                  h('div', { className: 'faq-arrow-2' }),
                ),
              ),
              h('h3', { className: 'h3 black' }, item.question),
            ),
            rich(item.answer, { className: 'black' }),
          ),
        );

      return h(
        'main',
        null,
        spacing('small'),
        h(
          'section',
          { className: 'container-width container-article-width' },
          h(
            'div',
            { className: 'description-article-container' },
            h(
              'div',
              { className: 'description-article-content' },
              h('h1', { className: 'h2 title-intro' }, data.title),
              spacing('small'),
              h(
                'div',
                { className: 'keywords-article-container' },
                (data.tags || []).map((tag) =>
                  h(
                    'a',
                    {
                      key: tag,
                      className: 'text-typo keywords-article',
                      style: { backgroundColor: COLOR },
                    },
                    tag,
                  ),
                ),
              ),
              spacing('small'),
              h(
                'figure',
                { className: 'home-article-image', style: { '--tag-color': COLOR } },
                data.image &&
                  h('img', {
                    src: asset(data.image),
                    alt: data.imageAlt || data.imageLegend || data.title,
                  }),
              ),
              data.imageLegend &&
                h(
                  'figcaption',
                  { className: 'image-legend image-legend-early text-typo i' },
                  data.imageLegend,
                ),
              spacing('small'),
              h('p', { className: 'p' }, data.description),
            ),
            h('img', { className: 'pattern-article', src: '/svg/paternArticle.svg', alt: '' }),
          ),
        ),
        spacing('medium'),
        h(
          'div',
          {
            className: 'ressources-container zoom-container zoom-container-ressource',
            style: { transform: 'none' },
          },
          h(
            'section',
            { className: 'container-width container-article-content' },
            blocks.filter((b) => b.type !== 'faq').map(renderBlock),
          ),
        ),
        faqs.map((block, i) =>
          h(
            'div',
            { key: i },
            spacing('large'),
            h(
              'div',
              { className: 'zoom-container-center faq-article-container' },
              h(
                'div',
                {
                  className:
                    'zoom-container background-interogation background-interogation-purple',
                  style: { transform: 'none' },
                },
                h(
                  'section',
                  { className: 'container-width' },
                  block.heading && h('h2', { className: 'h2 black' }, block.heading),
                  spacing('small-medium'),
                  h(
                    'div',
                    { className: 'wrapper-faq-container-info' },
                    (block.items || []).map(faqItem),
                  ),
                ),
              ),
            ),
          ),
        ),
        spacing('medium'),
      );
    },
  });

  CMS.registerPreviewTemplate('ressources', Article);
})();
