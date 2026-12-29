export const SITE = {
  name: 'acasa',
  title: 'acasa — Self-hosted modern home cloud solution',
  description:
    'Self-hosted modern home cloud solution. The website of acasa and the manual for the people who use it.',
  url: 'https://orga.casa',
  githubOrgUrl: 'https://github.com/acasaorg',
  acasaRepoUrl: 'https://github.com/acasaorg/acasa',
  websiteRepoUrl: 'https://github.com/acasaorg/acasa-website',
} as const;

export const NAV_ITEMS = [
  { label: 'Blog', href: '/blog/' },
  { label: 'Roadmap', href: '/roadmap/' },
  { label: 'Releases', href: '/releases/' },
  { label: 'Docs', href: '/docs/' },
] as const;
