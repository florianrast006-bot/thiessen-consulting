export type Locale = "de" | "en";

export interface NavLink {
  label: string;
  href: string;
}

export interface Cta {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  title: string;
  summary: string;
  task: string;
  benefit: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  location: string;
  period: string;
  summary: string;
  situation: string;
  task: string;
  contribution: string;
  approach: string;
  deliverables: string[];
  outcome: string;
  note?: string;
  tags: string[];
  coverImage: ProjectImage;
}

export interface TimelineItem {
  period: string;
  title: string;
  place: string;
}

export interface FactItem {
  label: string;
}

export interface CraftImage {
  src: string;
  alt: string;
  caption: string;
}

export interface FormField {
  label: string;
  placeholder?: string;
}

export interface Dictionary {
  meta: {
    siteName: string;
    titleTemplate: string;
    defaultDescription: string;
  };
  nav: {
    links: NavLink[];
    cta: Cta;
    langSwitchLabel: string;
  };
  footer: {
    tagline: string;
    servicesTitle: string;
    companyTitle: string;
    contactTitle: string;
    legalLinks: NavLink[];
    rights: string;
  };
  home: {
    hero: {
      eyebrow: string;
      title: string;
      titleAlt: string;
      subtitle: string;
      ctaPrimary: Cta;
      ctaSecondary: Cta;
      competencies: string[];
      imageAlt: string;
    };
    facts: {
      title: string;
      items: FactItem[];
    };
    servicesIntro: {
      eyebrow: string;
      title: string;
      subtitle: string;
      viewAll: Cta;
    };
    process: {
      eyebrow: string;
      title: string;
      subtitle: string;
      statement: string;
      steps: ProcessStep[];
    };
    projectsIntro: {
      eyebrow: string;
      title: string;
      subtitle: string;
      viewAll: Cta;
    };
    aboutTeaser: {
      eyebrow: string;
      title: string;
      body: string[];
      cta: Cta;
      imageAlt: string;
    };
    international: {
      eyebrow: string;
      title: string;
      body: string;
      focusTitle: string;
      focusAreas: string[];
      regionsTitle: string;
      regions: string[];
    };
    publicationTeaser: {
      eyebrow: string;
      title: string;
      body: string;
      cta: Cta;
    };
    contactTeaser: {
      eyebrow: string;
      title: string;
      body: string;
      cta: Cta;
    };
  };
  services: {
    hero: { eyebrow: string; title: string; subtitle: string };
    items: Service[];
    ctaBand: { title: string; body: string; cta: Cta };
  };
  projects: {
    hero: { eyebrow: string; title: string; subtitle: string };
    items: Project[];
    disclaimer: string;
    backToList: string;
    detailLabels: {
      situation: string;
      task: string;
      contribution: string;
      approach: string;
      deliverables: string;
      outcome: string;
      period: string;
      location: string;
      client: string;
    };
    ctaBand: { title: string; body: string; cta: Cta };
  };
  about: {
    hero: { eyebrow: string; title: string; subtitle: string };
    intro: string[];
    timelineTitle: string;
    timeline: TimelineItem[];
    craftTitle: string;
    craftSubtitle: string;
    craftImages: CraftImage[];
    qualificationsTitle: string;
    qualifications: string[];
    languagesTitle: string;
    languages: { name: string; level: string }[];
  };
  publications: {
    hero: { eyebrow: string; title: string; subtitle: string };
    workbook: {
      title: string;
      publisher: string;
      year: string;
      description: string;
      features: string[];
      note: string;
    };
  };
  contact: {
    hero: { eyebrow: string; title: string; subtitle: string };
    details: {
      emailLabel: string;
      email: string;
      locationLabel: string;
      location: string;
      areaLabel: string;
      area: string;
    };
    form: {
      name: FormField;
      organization: FormField;
      email: FormField;
      projectType: FormField;
      projectTypeOptions: string[];
      projectLocation: FormField;
      timeline: FormField;
      message: FormField;
      privacy: string;
      submit: string;
      success: string;
      fallback: string;
      error: string;
    };
  };
  legal: {
    imprint: { title: string };
    privacy: { title: string };
    aiDisclosure: { title: string };
  };
  notFound: {
    title: string;
    body: string;
    cta: Cta;
  };
}
