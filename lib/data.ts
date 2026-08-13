import {
  Package,
  Layers,
  Box,
  Wind,
  FileText,
  Recycle,
  Globe2,
  Ship,
  FileCheck2,
  Search,
  Boxes,
  ShieldCheck,
  Leaf,
  Award,
  Clock,
  Users,
  Factory,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';

export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  specs: { label: string; value: string }[];
  icon: LucideIcon;
  gsmRange: string;
  applications: string[];
};

export const products: Product[] = [
  {
    id: 'kraft-paper',
    name: 'Kraft Paper',
    tagline: 'Strong. Sustainable. Versatile.',
    description:
      'High-tear-strength kraft paper manufactured from virgin and recycled long-fibre pulp — engineered for bags, sacks, lamination and industrial wrapping where burst strength matters.',
    image:
      'https://images.pexels.com/photos/16549277/pexels-photo-16549277.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Package,
    gsmRange: '80 – 300 GSM',
    specs: [
      { label: 'Burst Factor', value: '28+' },
      { label: 'Moisture', value: '7–9%' },
      { label: 'Roll Width', value: 'Up to 2200 mm' },
    ],
    applications: ['Shopping bags', 'Cement sacks', 'Lamination', 'Industrial wrap'],
  },
  {
    id: 'packaging-paper',
    name: 'Packaging Paper',
    tagline: 'Engineered for safe transit.',
    description:
      'Rigid, printable packaging grades for corrugated boxes, cartons and protective wrapping — consistent caliper, smooth surface and excellent runnability on high-speed convertors.',
    image:
      'https://images.pexels.com/photos/8015467/pexels-photo-8015467.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Box,
    gsmRange: '120 – 400 GSM',
    specs: [
      { label: 'Cobb Value', value: '60 g/m²' },
      { label: 'Smoothness', value: 'High' },
      { label: 'Folding Endur.', value: '120+' },
    ],
    applications: ['Corrugated boxes', 'Cartons', 'Interleaving', 'Protective wrap'],
  },
  {
    id: 'duplex-board',
    name: 'Duplex Board',
    tagline: 'Premium surface for premium print.',
    description:
      'Coated duplex board with a bright white printing face and grey back — the preferred substrate for folding cartons, pharmaceuticals, cosmetics and food-grade packaging.',
    image:
      'https://images.pexels.com/photos/8250893/pexels-photo-8250893.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Layers,
    gsmRange: '230 – 450 GSM',
    specs: [
      { label: 'Brightness', value: '88%+' },
      { label: 'Coating', value: 'Single / Double' },
      { label: 'Stiffness', value: 'High' },
    ],
    applications: ['Folding cartons', 'Pharma boxes', 'Cosmetics', 'Food packaging'],
  },
  {
    id: 'tissue-paper',
    name: 'Tissue Paper',
    tagline: 'Soft strength, every sheet.',
    description:
      'Ultra-soft, high-absorbency tissue grades for hygienic and gift applications — lint-free, skin-friendly and available in white and custom colours with flexible sheet/roll formats.',
    image:
      'https://images.pexels.com/photos/3963077/pexels-photo-3963077.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Wind,
    gsmRange: '14 – 40 GSM',
    specs: [
      { label: 'Absorbency', value: 'Rapid' },
      { label: 'Softness', value: 'Premium' },
      { label: 'Wet Strength', value: 'Optional' },
    ],
    applications: ['Hygiene products', 'Gift wrapping', 'Napkins', 'Industrial wipes'],
  },
  {
    id: 'writing-printing',
    name: 'Writing & Printing Paper',
    tagline: 'Crisp. Bright. Reliable.',
    description:
      'Premium wood-free writing and printing paper with uniform formation and high opacity — designed for office stationery, books, catalogues and high-speed inkjet/laser printing.',
    image:
      'https://images.pexels.com/photos/8250884/pexels-photo-8250884.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: FileText,
    gsmRange: '60 – 120 GSM',
    specs: [
      { label: 'Brightness', value: '92%+' },
      { label: 'Opacity', value: '90%+' },
      { label: 'Print', value: 'Inkjet / Laser' },
    ],
    applications: ['Notebooks', 'Books', 'Catalogues', 'Office paper'],
  },
  {
    id: 'recycled-paper',
    name: 'Recycled Paper',
    tagline: 'Closing the fibre loop.',
    description:
      'Eco-conscious recycled grades produced from post-consumer waste with no compromise on runnability — the responsible choice for brands committed to circular, low-carbon packaging.',
    image:
      'https://images.pexels.com/photos/2967770/pexels-photo-2967770.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    icon: Recycle,
    gsmRange: '70 – 280 GSM',
    specs: [
      { label: 'Recycled Content', value: '100%' },
      { label: 'Certification', value: 'FSC Mix' },
      { label: 'Carbon', value: 'Low' },
    ],
    applications: ['Eco packaging', 'Notebooks', 'Carrier bags', 'Inserts'],
  },
];

export type Step = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const exportSteps: Step[] = [
  {
    number: '01',
    title: 'Enquiry & Consultation',
    description:
      'Share your grade, GSM, dimensions and destination. Our team responds within 24 hours with a tailored product spec and indicative pricing.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Sampling & Approval',
    description:
      'Physical samples are dispatched for lab testing and buyer approval. Specifications are locked once the sample is signed off.',
    icon: FileCheck2,
  },
  {
    number: '03',
    title: 'Production & QC',
    description:
      'Production runs under ISO-grade quality control with batch traceability — every reel is tested for burst, moisture and grammage before release.',
    icon: Factory,
  },
  {
    number: '04',
    title: 'Packing & Documentation',
    description:
      'Export-grade packing with pallets and edge protectors. We handle invoicing, packing lists, COO and all shipping documentation in-house.',
    icon: Boxes,
  },
  {
    number: '05',
    title: 'Shipping & Tracking',
    description:
      'FOB or CIF through our trusted logistics network — real-time vessel tracking and proactive ETAs keep you informed to the last mile.',
    icon: Ship,
  },
];

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const whyChooseUs: Feature[] = [
  {
    title: 'Certified Quality',
    description:
      'ISO 9001 manufacturing with FSC-certified fibre sourcing and batch-level traceability on every shipment.',
    icon: ShieldCheck,
  },
  {
    title: 'Sustainable by Design',
    description:
      'Closed-loop water recovery, solar-assisted drying and 100% recycled-content options across our product range.',
    icon: Leaf,
  },
  {
    title: 'Global Compliance',
    description:
      'REACH, RoHS and EU food-grade compliant documentation ready — accepted by customs in 40+ destination markets.',
    icon: Globe2,
  },
  {
    title: 'On-Time Dispatch',
    description:
      '98.6% on-time dispatch record with dedicated vessel slots during peak season so your line never waits.',
    icon: Clock,
  },
  {
    title: 'Dedicated Key Account Team',
    description:
      'A single relationship manager handles your account end-to-end — from spec to post-landing support.',
    icon: Users,
  },
  {
    title: 'Competitive Volume Pricing',
    description:
      'Direct-from-mill pricing with transparent grade indexes and flexible MOQs for growing importers.',
    icon: TrendingUp,
  },
];

export const stats = [
  { value: '17+', label: 'Years of Export Experience' },
  { value: '40+', label: 'Countries Served' },
  { value: '120K+', label: 'Tonnes Shipped Annually' },
  { value: '98.6%', label: 'On-Time Dispatch Rate' },
];

export const certifications = ['ISO 9001', 'FSC', 'REACH', 'RoHS', 'BIS', 'CE'];

export const exportRegions = [
  { region: 'Europe', countries: '18 markets', share: '38%' },
  { region: 'Middle East', countries: '9 markets', share: '24%' },
  { region: 'North America', countries: '4 markets', share: '18%' },
  { region: 'South-East Asia', countries: '7 markets', share: '14%' },
  { region: 'Africa', countries: '6 markets', share: '6%' },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Export', href: '#export' },
  { label: 'Process', href: '#process' },
  { label: 'Sustainability', href: '#sustainability' },
  { label: 'Contact', href: '#contact' },
];
