export const LOCALES = ['en', 'sq'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export function isLocale(value: string | null | undefined): value is Locale {
  return value === 'en' || value === 'sq';
}

export function localeFromPathname(pathname: string | null | undefined): Locale {
  if (!pathname) return DEFAULT_LOCALE;
  return pathname === '/sq' || pathname.startsWith('/sq/') ? 'sq' : 'en';
}

export function localePath(locale: Locale, path: string): string {
  if (locale === 'en') return path;
  return path === '/' ? '/sq' : `/sq${path}`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const bare = pathname === '/sq' ? '/' : pathname.startsWith('/sq/') ? pathname.slice(3) : pathname;
  return localePath(target, bare || '/');
}

const CATS_EN: Record<string, string> = {
  'gis-agri': 'GIS & Agriculture',
  software: 'Software Development',
  cadastre: 'Geodetic & Cadastral Surveying',
  forestry: 'Forestry',
};

const CATS_SQ: Record<string, string> = {
  'gis-agri': 'GIS dhe bujqësi',
  software: 'Zhvillim softueri',
  cadastre: 'Matje gjeodezike dhe kadastrale',
  forestry: 'Pylltari',
};

export function catLabel(category: string, locale: Locale): string {
  const map = locale === 'sq' ? CATS_SQ : CATS_EN;
  return map[category] || category;
}

interface CommonDict {
  skip: string;
  cta: string;
  menuOpen: string;
  menuClose: string;
  primaryNav: string;
  mobileNav: string;
  langSwitch: string;
  langSwitchLabel: string;
  langSwitchHrefLang: string;
  themeDark: string;
  themeLight: string;
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    technology: string;
    contact: string;
  };
  footer: {
    description: string;
    pages: string;
    services: string;
    contact: string;
    serviceLinks: { href: string; label: string }[];
    rights: string;
    licence: string;
    socialFacebook: string;
    socialTwitter: string;
    socialLinkedin: string;
  };
  explorer: {
    filterLabel: string;
    all: string;
    projectsWord: string;
    projectsShown: string;
    fallbackDesc: string;
    openPrefix: string;
    ask: string;
    close: string;
    noscriptPrefix: string;
    services: string;
    contact: string;
    noscriptSuffix: string;
  };
  lightbox: {
    viewer: string;
    close: string;
    prev: string;
    next: string;
    hint: string;
  };
  form: {
    name: string;
    email: string;
    subject: string;
    message: string;
    success: string;
    error: string;
    sending: string;
  };
}

export const dict: Record<Locale, CommonDict> = {
  en: {
    skip: 'Skip to content',
    cta: 'Start a project',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    primaryNav: 'Primary',
    mobileNav: 'Mobile',
    langSwitch: 'Shfaq faqen në shqip',
    langSwitchLabel: 'SQ',
    langSwitchHrefLang: 'sq',
    themeDark: 'Switch to dark theme',
    themeLight: 'Switch to light theme',
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      technology: 'Technology',
      contact: 'Contact',
    },
    footer: {
      description:
        'One of the largest companies in south east Europe specialized in Geoinformation disciplines — GIS, land administration, cadastre, agriculture and software development.',
      pages: 'Pages',
      services: 'Services',
      contact: 'Contact',
      serviceLinks: [
        { href: '/services#gis', label: 'GIS & Software Development' },
        { href: '/services#surveying', label: 'Surveying' },
        { href: '/services#mapping', label: 'Mapping & Remote Sensing' },
        { href: '/services#agri', label: 'Agriculture & Forestry' },
        { href: '/services#ortho', label: 'Orthophotos' },
        { href: '/services#uav', label: 'Aerial Data Collection — UAV' },
      ],
      rights: 'Geo&Land — Kosova. All rights reserved.',
      licence: 'ISO 9001:2008 · Licensed by KCA · Licensed by MAFRD',
      socialFacebook: 'Geo&Land on Facebook',
      socialTwitter: 'Geo&Land on Twitter',
      socialLinkedin: 'Geo&Land on LinkedIn',
    },
    explorer: {
      filterLabel: 'Filter projects by category',
      all: 'All',
      projectsWord: 'projects',
      projectsShown: 'projects shown',
      fallbackDesc: 'Scope details are available on request — contact us for the full project record.',
      openPrefix: 'Open project details: ',
      ask: 'Ask about this project',
      close: 'Close project details',
      noscriptPrefix: 'The interactive project register requires JavaScript. Browse our',
      services: 'services',
      contact: 'contact us',
      noscriptSuffix: 'for the full project list.',
    },
    lightbox: {
      viewer: 'Image viewer',
      close: 'Close viewer',
      prev: 'Previous image',
      next: 'Next image',
      hint: 'Esc to close · ← → to browse',
    },
    form: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address.',
      subject: 'Please add a subject.',
      message: 'Please write a message.',
      success: 'Thank you — your message has been sent. We will reply within one working day.',
      error: 'Sorry, something went wrong. Please try again or email us at info@geoland-kosova.com.',
      sending: 'Sending…',
    },
  },
  sq: {
    skip: 'Kalo te përmbajtja',
    cta: 'Kërko ofertë',
    menuOpen: 'Hap menynë',
    menuClose: 'Mbyll menynë',
    primaryNav: 'Kryesore',
    mobileNav: 'Mobile',
    langSwitch: 'Show the site in English',
    langSwitchLabel: 'EN',
    langSwitchHrefLang: 'en',
    themeDark: 'Kalo në temë të errët',
    themeLight: 'Kalo në temë të çelët',
    nav: {
      home: 'Ballina',
      about: 'Rreth nesh',
      services: 'Shërbimet',
      projects: 'Projektet',
      technology: 'Teknologjia',
      contact: 'Kontakti',
    },
    footer: {
      description:
        'Vëzhgim i Tokës, softuer GIS, sensorim në distancë dhe matje për institucione dhe biznese në gjithë Ballkanin Perëndimor.',
      pages: 'Faqet',
      services: 'Shërbimet',
      contact: 'Kontakti',
      serviceLinks: [
        { href: '/services#gis', label: 'Zhvillim softueri dhe GIS' },
        { href: '/services#surveying', label: 'Matje dhe kadastër' },
        { href: '/services#mapping', label: 'Hartografi dhe sensorim në distancë' },
        { href: '/services#agri', label: 'Bujqësi dhe pylltari' },
        { href: '/services#ortho', label: 'Vëzhgim i Tokës' },
        { href: '/services#uav', label: 'Matje me dron (UAV)' },
      ],
      rights: 'Geo&Land — Kosova. Të gjitha të drejtat e rezervuara.',
      licence: 'ISO 9001:2008 · Licencuar nga AKK · Licencuar nga MBPZHR',
      socialFacebook: 'Geo&Land në Facebook',
      socialTwitter: 'Geo&Land në Twitter',
      socialLinkedin: 'Geo&Land në LinkedIn',
    },
    explorer: {
      filterLabel: 'Filtro projektet sipas kategorisë',
      all: 'Të gjitha',
      projectsWord: 'projekte',
      projectsShown: 'projekte të shfaqura',
      fallbackDesc: 'Detajet e fushëveprimit jepen me kërkesë — na kontaktoni për regjistrin e plotë të projektit.',
      openPrefix: 'Hap detajet e projektit: ',
      ask: 'Pyet për këtë projekt',
      close: 'Mbyll detajet e projektit',
      noscriptPrefix: 'Regjistri interaktiv i projekteve kërkon JavaScript. Shfletoni',
      services: 'shërbimet',
      contact: 'na kontaktoni',
      noscriptSuffix: 'për listën e plotë të projekteve.',
    },
    lightbox: {
      viewer: 'Shikuesi i imazheve',
      close: 'Mbyll shikuesin',
      prev: 'Imazhi i mëparshëm',
      next: 'Imazhi tjetër',
      hint: 'Esc për të mbyllur · ← → për të shfletuar',
    },
    form: {
      name: 'Ju lutemi shkruani emrin tuaj.',
      email: 'Ju lutemi shkruani një adresë email të vlefshme.',
      subject: 'Ju lutemi shtoni një subjekt.',
      message: 'Ju lutemi shkruani një mesazh.',
      success: 'Faleminderit — mesazhi juaj u dërgua. Do të përgjigjemi brenda një dite pune.',
      error: 'Diçka shkoi keq. Ju lutemi provoni përsëri ose shkruani në info@geoland-kosova.com.',
      sending: 'Duke dërguar…',
    },
  },
};

export function getDict(locale: Locale): CommonDict {
  return dict[locale];
}

export function navLinks(locale: Locale): { key: string; href: string; label: string }[] {
  const d = getDict(locale);
  return [
    { key: 'home', href: localePath(locale, '/'), label: d.nav.home },
    { key: 'about', href: localePath(locale, '/about'), label: d.nav.about },
    { key: 'services', href: localePath(locale, '/services'), label: d.nav.services },
    { key: 'projects', href: localePath(locale, '/projects'), label: d.nav.projects },
    { key: 'technology', href: localePath(locale, '/technology'), label: d.nav.technology },
    { key: 'contact', href: localePath(locale, '/contact'), label: d.nav.contact },
  ];
}
