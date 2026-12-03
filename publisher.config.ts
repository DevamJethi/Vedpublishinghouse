/**
 * Centralized Publisher Configuration — Ved Publishing House (વેદ પબ્લિશિંગ હાઉસ)
 * Extracted directly from official company poster and brand identity.
 */

export interface PublisherConfig {
  name: string;
  gujaratiName: string;
  shortName: string;
  tagline: string;
  motto: string;
  mottoGujarati: string;
  slogan: string;
  sloganGujarati: string;
  description: string;
  director: string;
  foundedYear: number;
  contact: {
    email: string;
    submissionsEmail: string;
    phone: string;
    phoneFormatted: string;
    whatsappUrl: string;
    address: {
      line1: string;
      city: string;
      state: string;
      country: string;
    };
    businessHours: string;
    social: {
      instagram: string;
      whatsapp: string;
    };
  };
  genres: string[];
  manuscriptStatuses: string[];
  publishingTypes: string[];
  services: {
    id: string;
    name: string;
    gujaratiName: string;
    shortDescription: string;
    gujaratiDescription: string;
    detailedDescription: string;
    icon: string;
    badge?: string;
  }[];
  stats: {
    label: string;
    value: string;
  }[];
  benefits: {
    title: string;
    gujaratiTitle: string;
    description: string;
    icon: string;
  }[];
}

export const publisherConfig: PublisherConfig = {
  name: "Ved Publishing House",
  gujaratiName: "વેદ પબ્લિશિંગ હાઉસ",
  shortName: "Ved Publishing",
  tagline: "Your One Stop Solution for Academic & Professional Publishing",
  motto: "Idea Yours – Publishing Ours",
  mottoGujarati: "Idea તમારું - Publishing અમારું!",
  slogan: "Your Words... Our Responsibility... Your Success is Our Priority!",
  sloganGujarati: "તમારા શબ્દો... અમારી જવાબદારી... તમારી સફળતા અમારી પ્રાથમિકતા!",
  description:
    "Ved Publishing House is a premier academic, literary, and professional publishing house dedicated to bringing authors' visions to life. From official ISBN registration and high-definition printing to thesis publication and archival-grade binding, we transform your manuscript into a masterfully produced book.",
  director: "Dr. Haresh B. Dayatar",
  foundedYear: 2018,
  contact: {
    email: "vedpublishinghouse@gmail.com",
    submissionsEmail: "vedpublishinghouse@gmail.com",
    phone: "+917621870709",
    phoneFormatted: "+91 76218 70709",
    whatsappUrl: "https://wa.me/917621870709?text=Hello%20Dr.%20Haresh,%20I%20am%20interested%20in%20publishing%20my%20book%20with%20Ved%20Publishing%20House.",
    address: {
      line1: "Academic & Editorial Desk",
      city: "Gujarat",
      state: "Gujarat",
      country: "India",
    },
    businessHours: "Monday – Saturday: 9:00 AM – 7:00 PM IST",
    social: {
      instagram: "https://instagram.com/vedpublishinghouse",
      whatsapp: "https://wa.me/917621870709",
    },
  },
  genres: [
    "Academic & Research Monograph",
    "PhD Thesis / Dissertation",
    "College & University Project Report",
    "Literature & Fiction (Gujarati / English / Hindi)",
    "Poetry & Gazal Anthologies (કાવ્યસંગ્રહ)",
    "Non-Fiction & Biography",
    "Philosophy, Heritage & Spiritual Studies",
    "Educational & Competitive Examination Books",
    "Self-Help, Leadership & Motivation",
    "Children's Literature & Storybooks",
  ],
  manuscriptStatuses: [
    "Complete Manuscript Ready",
    "Draft Complete (Requires Proofreading)",
    "Work in Progress (50%+ Completed)",
    "Thesis / Project Ready for Binding & Print",
    "Concept / Outline Phase",
  ],
  publishingTypes: [
    "Book Publishing with Official ISBN",
    "Thesis & Project Hardcover / Gold Foil Print",
    "High-Volume Custom Printing & Binding",
    "Custom Cover Design, Layout & Typesetting",
    "Digital E-Book & Global Distribution",
  ],
  services: [
    {
      id: "isbn-publishing",
      name: "Book Publishing (with ISBN)",
      gujaratiName: "Book Publishing (ISBN સાથે)",
      shortDescription: "Professional book publication with official government-registered ISBN assignment and cataloging.",
      gujaratiDescription: "તમારી પુસ્તકને ISBN સાથે પ્રોફેશનલ રીતે પ્રકાશિત કરીએ.",
      detailedDescription:
        "Complete legal deposit, official ISBN registration, barcode generation, and publication under the prestigious imprint of Ved Publishing House.",
      icon: "BookOpenCheck",
      badge: "Official ISBN",
    },
    {
      id: "high-quality-printing",
      name: "High Quality Printing",
      gujaratiName: "High Quality Printing",
      shortDescription: "Crisp, attractive print results on premium imported paper stocks with rich ink density.",
      gujaratiDescription: "ઉત્તમ ગુણવત્તાવાળા પ્રિન્ટિંગ સાથે સ્પષ્ટ અને આકર્ષક પરિણામ.",
      detailedDescription:
        "State-of-the-art digital and offset presses producing flawless type sharpness, vivid color plates, and durable paper options from 70 GSM to 130 GSM.",
      icon: "Printer",
      badge: "HD Print",
    },
    {
      id: "strong-binding",
      name: "Strong & Durable Binding",
      gujaratiName: "Strong Binding",
      shortDescription: "Reinforced hardcover and softcover binding safeguarding your book for lifelong preservation.",
      gujaratiDescription: "મજબૂત અને ટકાઉ બાઈન્ડિંગથી તમારી પુસ્તકને લાંબી આયુ સુધી સુરક્ષિત.",
      detailedDescription:
        "Smyth sewn, thermal perfect binding, and archival cloth or leatherette hardbounds designed to withstand decades of frequent reading.",
      icon: "ShieldCheck",
      badge: "Long Life",
    },
    {
      id: "thesis-project",
      name: "Thesis & Project Printing",
      gujaratiName: "Thesis / Project Printing",
      shortDescription: "University-standard formatting, golden embossing, and presentation-grade binding for academic research.",
      gujaratiDescription: "થિસિસ, પ્રોજેક્ટ, રિસર્ચ પેપરને પ્રોફેશનલ બુક સાથે પ્રિન્ટ કરીએ.",
      detailedDescription:
        "Specialized academic printing for PhD dissertations, Master's theses, institutional research papers, and technical project reports meeting strict university guidelines.",
      icon: "GraduationCap",
      badge: "Academic",
    },
    {
      id: "custom-design",
      name: "Custom Design & Layout",
      gujaratiName: "Custom Design & Layout",
      shortDescription: "Bespoke front and back cover designs, aesthetic interior typesetting, and typography.",
      gujaratiDescription: "તમારી પુસ્તકનું કવર ડિઝાઇન, લેઆઉટ અને ટાઈપસેટિંગ - બધું અમારી પાસે.",
      detailedDescription:
        "Our skilled artists craft eye-catching jacket artwork, balanced page grids, multilingual Gujarati/Hindi/English font pairing, and publication-ready proofs.",
      icon: "Palette",
      badge: "Creative",
    },
  ],
  benefits: [
    {
      title: "Affordable & Transparent Cost",
      gujaratiTitle: "યોગ્ય ખર્ચે શ્રેષ્ઠ સેવા",
      description: "Premium editorial and printing excellence at the most accessible author-friendly pricing.",
      icon: "Banknote",
    },
    {
      title: "Guaranteed On-Time Delivery",
      gujaratiTitle: "સમયસર ડિલિવરી",
      description: "Strict project milestones and rapid turnarounds for books, academic projects, and theses.",
      icon: "Clock",
    },
    {
      title: "Personalized 1-on-1 Guidance",
      gujaratiTitle: "વ્યક્તિનિષ્ઠ માર્ગદર્શન અને સહયોગ",
      description: "Direct mentorship and collaborative consultation led by Dr. Haresh B. Dayatar.",
      icon: "UserCheck",
    },
    {
      title: "100% Author Rights Retained",
      gujaratiTitle: "સંપૂર્ણ અધિકાર લેખક પાસે",
      description: "You retain total copyright, intellectual property, and royalties of your creative work.",
      icon: "CheckCircle2",
    },
  ],
  stats: [
    { label: "Published Titles", value: "350+" },
    { label: "Academic Theses & Projects", value: "500+" },
    { label: "ISBN Certified Titles", value: "100%" },
    { label: "Author Satisfaction", value: "99.8%" },
  ],
};
