export interface Social { label: string; url: string }

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  details: string;
  stack: string[];
  image: string;
  link: string;
  linkLabel: string;
  featured: boolean;
}

export interface Service {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface Step { title: string; text: string }
export interface Fact { label: string; value: string }
export interface Recognition { title: string; note: string }
export interface Faq { q: string; a: string }

export interface SiteContent {
  profile: {
    name: string;
    role: string;
    location: string;
    email: string;
    phone: string;
    availability: { open: boolean; text: string };
    resumeUrl: string;
    formspreeId: string;
    socials: Social[];
  };
  seo: { title: string; description: string };
  hero: { headline: string; intro: string };
  projects: Project[];
  services: Service[];
  process: Step[];
  about: { bio: string[]; facts: Fact[]; recognitions: Recognition[] };
  solidify: { status: string; waitlistOpen: boolean; faq: Faq[] };
}
