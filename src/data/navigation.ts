import type { NavId } from "@typings/navigation";

// Los textos de los links viven en messages/{es,en}.json (nav.links.<id>); acá solo van destino e id.
export interface NavItem {
  href: string;
  id: NavId;
}

const allLinks: Record<string, NavItem> = {
  hero: { href: "/#hero", id: 'hero' },
  highlights: { href: "/#highlights", id: 'highlights' },
  projects: { href: "/#projects", id: 'projects' },
  tech: { href: "/#tech", id: 'tech' },
  about: { href: "/#about", id: 'about' },
  experience: { href: "/#experience", id: 'experience' },
  value: { href: "/#value", id: 'value' },
  contact: { href: "/#contact", id: 'contact' },
};

const buildLinks = (keys: NavId[]): NavItem[] => {
  return keys.map(key => allLinks[key]);
};


export const links = buildLinks([
  'projects',
  'tech',
  'about',
  'experience',
  'contact'
]);


export const mobileLinks = buildLinks([
  'highlights',
  'projects',
  'tech',
  'about',
  'experience',
  'contact'
]);

export const SPALinks = buildLinks([
  'hero',
  'highlights',
  'projects',
  'tech',
  'about',
  'experience',
  'value',
  'contact'
]);

export const pagesLinks: NavItem[] = [
  { href: "/about", id: 'about' },
  { href: "/contact", id: 'contact' },
  { href: "/projects", id: 'projects' },
];
