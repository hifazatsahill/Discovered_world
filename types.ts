// All Veo-related types have been removed.

export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
  isButton?: boolean;
  action?: () => void;
  dropdown?: NavItem[];
}

export interface HeaderData {
  logo?: {
    imageUrl: string;
    altText: string;
  };
  navItems: NavItem[];
}

export interface HeroSlide {
  image: string;
  title: string;
  description: string[];
}

export interface HeroData {
  slides: HeroSlide[];
  ctaPrimary: {
    text: string;
    action: () => void;
  };
  ctaSecondary: {
    text: string;
    action: () => void;
  };
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  title: string;
  description: string[];
  image: string;
  codeSnippet?: string;
}

export interface LocationItem {
  id: string;
  name: string;
  description: string[];
  image: string;
  learnMoreUrl?: string;
}

export interface AboutData {
  title: string;
  mission: {
    title: string;
    text: string;
  };
  vision: {
    title: string;
    text: string;
  };
  team: {
    name: string;
    role: string;
    image: string;
  }[];
}

export interface FooterLink {
    label: string;
    href: string;
    action?: () => void;
}

export interface FooterColumn {
    title: string;
    links: FooterLink[];
}

export interface FooterData {
    columns: FooterColumn[];
    contactInfo: {
        phone: string;
        email: string;
    };
    socialLinks: { icon: string; href: string }[];
}


export interface ContactFormData {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

export interface HelpMessage {
    sender: 'user' | 'bot';
    text: string;
}