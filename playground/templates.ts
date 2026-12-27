export type TemplateLink = {
  id: string;
  title: string;
  summary: string;
  href: string;
};

export const TEMPLATES: TemplateLink[] = [
  {
    id: 'shop',
    title: 'Shop',
    summary: 'A full storefront with catalog, product pages, bag, checkout, and orders.',
    href: '/templates/shop/',
  },
  {
    id: 'dashboard',
    title: 'Dashboard',
    summary: 'An operations console with revenue, orders, customers, and reports.',
    href: '/templates/dashboard/',
  },
  {
    id: 'inbox',
    title: 'Inbox',
    summary: 'A support desk with folders, SLA, assignment, and customer context.',
    href: '/templates/inbox/',
  },
  {
    id: 'workspace',
    title: 'Workspace',
    summary: 'A product workspace with sprint overview, board, backlog, and team load.',
    href: '/templates/workspace/',
  },
];

export function openTemplate(href: string) {
  window.open(href, '_blank', 'noopener,noreferrer');
}
