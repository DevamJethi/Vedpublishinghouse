/**
 * Centralized Publisher Configuration
 * Edit this file to customize the publishing house's name, brand identity,
 * contact details, services, genres, and editorial messaging.
 */

export interface PublisherConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  foundedYear: number;
  contact: {
    email: string;
    submissionsEmail: string;
    phone: string;
    address: {
      line1: string;
      line2?: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
    };
    businessHours: string;
    social: {
      twitter?: string;
      instagram?: string;
      linkedin?: string;
      goodreads?: string;
    };
  };
  genres: string[];
  manuscriptStatuses: string[];
  publishingTypes: string[];
  services: {
    id: string;
    name: string;
    shortDescription: string;
    detailedDescription: string;
    icon: string;
  }[];
  stats: {
    label: string;
    value: string;
  }[];
}

export const publisherConfig: PublisherConfig = {
  name: "Aethelgard & Holt Publishers",
  shortName: "Aethelgard & Holt",
  tagline: "Curators of Exceptional Literature, Scholarship, and Thought.",
  description: "An independent publishing house dedicated to bringing transformative voices, rigorous scholarship, and literary masterpieces into the hands of readers worldwide. From manuscript development to global distribution, we craft books that endure.",
  foundedYear: 1998,
  contact: {
    email: "inquiries@aethelgardpress.com",
    submissionsEmail: "submissions@aethelgardpress.com",
    phone: "+1 (212) 847-9200",
    address: {
      line1: "420 Lexington Avenue, Suite 1400",
      line2: "The Chrysler Building Annex",
      city: "New York",
      state: "NY",
      postalCode: "10170",
      country: "United States",
    },
    businessHours: "Monday – Friday: 9:00 AM – 6:00 PM EST",
    social: {
      twitter: "https://twitter.com/aethelgardpress",
      instagram: "https://instagram.com/aethelgardpress",
      linkedin: "https://linkedin.com/company/aethelgard-press",
      goodreads: "https://goodreads.com/publisher/aethelgard",
    },
  },
  genres: [
    "Literary Fiction",
    "Commercial Fiction",
    "Non-Fiction / Essays",
    "Biography & Memoir",
    "History & Cultural Studies",
    "Philosophy & Academic",
    "Poetry",
    "Mystery & Psychological Thriller",
    "Speculative & Science Fiction",
    "Self-Development & Leadership",
    "Children's & Young Adult",
    "Art, Architecture & Photography",
  ],
  manuscriptStatuses: [
    "Complete Manuscript",
    "First Draft Complete",
    "Work in Progress (50%+ completed)",
    "Book Proposal & Sample Chapters",
    "Concept / Outline Only",
  ],
  publishingTypes: [
    "Print Edition (Hardcover & Paperback)",
    "Digital Edition (E-book / Kindle / ePub)",
    "Print + Digital Simultaneous Release",
    "Collector's / Limited Fine Binding",
    "Not Sure / Seeking Editorial Guidance",
  ],
  services: [
    {
      id: "evaluation",
      name: "Manuscript Evaluation",
      shortDescription: "In-depth editorial critique assessing pacing, thematic depth, voice, and commercial positioning.",
      detailedDescription: "Our senior editors conduct comprehensive structural assessments, providing detailed editorial memorandums and actionable guidance to refine your narrative or scholarly thesis.",
      icon: "BookOpenCheck",
    },
    {
      id: "editing",
      name: "Editing & Proofreading",
      shortDescription: "Meticulous developmental editing, line editing, and rigorous copyediting by veteran literary editors.",
      detailedDescription: "Multi-pass refinement adhering to the Chicago Manual of Style. We preserve your unique authorial voice while polishing prose, rhythm, syntax, and accuracy.",
      icon: "Feather",
    },
    {
      id: "book-design",
      name: "Interior Typography & Book Design",
      shortDescription: "Custom typographic layout, elegant running headers, and bespoke chapter ornamentations.",
      detailedDescription: "Designed according to classical bookcraft principles. We carefully select typefaces, margins, drop caps, and page grids to ensure reading comfort in both print and digital formats.",
      icon: "Columns3",
    },
    {
      id: "cover-design",
      name: "Cover Art & Jacket Design",
      shortDescription: "Compelling, gallery-grade cover design tailored for bookstore prestige and digital visibility.",
      detailedDescription: "Collaborating with master typographers and illustrators, we produce covers that capture the soul of your work and immediately engage discerning readers and book buyers.",
      icon: "Palette",
    },
    {
      id: "isbn-legal",
      name: "ISBN & Publishing Rights Support",
      shortDescription: "Official ISBN assignment, Library of Congress cataloging, barcoding, and copyright filing.",
      detailedDescription: "Complete administrative handling of publishing registrations, legal deposit copies, and preservation of 100% of your subsidiary, translation, and adaptation rights.",
      icon: "ShieldCheck",
    },
    {
      id: "printing",
      name: "Fine Printing & Production",
      shortDescription: "Archival paper, smyth-sewn bindings, foil stamping, and environmentally conscious press runs.",
      detailedDescription: "We partner with premier craft bookbinders and certified FSC printers to deliver tactile, heirloom-quality hardcovers, dust jackets, and trade paperbacks.",
      icon: "Printer",
    },
    {
      id: "distribution",
      name: "Global Distribution & Wholesaling",
      shortDescription: "Direct placement in major bookstore wholesalers, independent shops, and global digital retailers.",
      detailedDescription: "Direct supply through Ingram, Baker & Taylor, Barnes & Noble, Bookshop.org, Amazon, and international networks across North America, Europe, and the Commonwealth.",
      icon: "Globe",
    },
    {
      id: "author-support",
      name: "Dedicated Author Mentorship",
      shortDescription: "A singular dedicated publishing manager walking you through every milestone from draft to launch.",
      detailedDescription: "Direct phone and editorial conferences, scheduled production updates, guidance on literary awards, and post-launch catalog maintenance.",
      icon: "UserCheck",
    },
    {
      id: "marketing",
      name: "Literary PR & Strategic Promotion",
      shortDescription: "Advance review copy (ARC) campaigns, press outreach, editorial reviews, and targeted launches.",
      detailedDescription: "Tailored publicity pitching to literary journals, trade publications (Kirkus, Publishers Weekly), media podcasts, and influential literary critics.",
      icon: "Megaphone",
    },
  ],
  stats: [
    { label: "Published Titles", value: "340+" },
    { label: "Literary Awards & Citations", value: "48" },
    { label: "Countries Distributed", value: "36" },
    { label: "Author Rights Retained", value: "100%" },
  ],
};
