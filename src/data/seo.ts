import { site, socials } from './site';

interface PageMeta {
  title: string;
  description: string;
  /** Name in the breadcrumb trail; the homepage has none */
  crumb?: string;
}

/** Every public route. The build writes one HTML file per entry (scripts/prerender.mjs); keep public/sitemap.xml in step. */
export const pages: Record<string, PageMeta> = {
  '/': {
    title: 'Website and Software Development Company in India | Vercitty Creations',
    description:
      'Vercitty Creations is an independent digital studio in India for website development, custom software, web applications, UI/UX design, graphic design and video editing.',
  },
  '/work': {
    title: 'Our Work: Websites, Web Apps and Software | Vercitty Creations',
    description: 'Websites, web platforms, business software and video by Vercitty Creations, across healthcare, education, real estate, fitness and more.',
    crumb: 'Work',
  },
  '/privacy': {
    title: 'Privacy Policy | Vercitty Creations',
    description: 'How Vercitty Creations collects, uses, shares and protects the personal information you give us.',
    crumb: 'Privacy Policy',
  },
  '/terms': {
    title: 'Terms of Service | Vercitty Creations',
    description: 'The terms that apply when you use the Vercitty Creations website and services.',
    crumb: 'Terms of Service',
  },
  '/cookies': {
    title: 'Cookie Policy | Vercitty Creations',
    description: 'What cookies are, how the Vercitty Creations website may use them, and how to manage your preferences.',
    crumb: 'Cookie Policy',
  },
  '/disclaimer': {
    title: 'Disclaimer | Vercitty Creations',
    description: 'The limits of the information, links and services offered on the Vercitty Creations website.',
    crumb: 'Disclaimer',
  },
};

export const notFound: PageMeta = { title: 'Page not found | Vercitty Creations', description: 'This page does not exist.' };

export const canonical = (path: string) => site.url + path;

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function structuredData(path: string, { crumb }: PageMeta) {
  const organization = `${site.url}/#organization`;
  const graph: object[] = [
    {
      '@type': 'Organization',
      '@id': organization,
      name: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/images/branding/icon-512.png`,
      email: site.email,
      sameAs: socials.map(({ href }) => href),
    },
    { '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, url: `${site.url}/`, publisher: { '@id': organization } },
  ];
  if (crumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: crumb, item: canonical(path) },
      ],
    });
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

/** Head tags for the prerendered file, so crawlers and link previews get them without running JavaScript */
export function renderHead(path: string) {
  const page = pages[path];
  if (!page) return `<title>${escape(notFound.title)}</title>\n    <meta name="robots" content="noindex" />`;
  const title = escape(page.title);
  const description = escape(page.description);
  const url = canonical(path);
  const image = `${site.url}/images/branding/social-card.png`;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${site.name}" />`,
    '<meta property="og:locale" content="en_IN" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="${site.name}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${structuredData(path, page)}</script>`,
  ].join('\n    ');
}
