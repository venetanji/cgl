export interface NavItem {
  href: string;
  label: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { href: '/why-cgl', label: 'Why CGL' },
  { href: '/progress-plan', label: 'Progress Plan' },
  { href: '/programs', label: 'Programs' },
  { href: '/research', label: 'Research' },
  { href: '/tv-show-guide', label: 'TV Show Guide' },
  { href: '/ddmhw', label: 'DDMHW' },
];

export const CTA_NAV: NavItem = {
  href: '/book',
  label: 'Book a sample class',
};
