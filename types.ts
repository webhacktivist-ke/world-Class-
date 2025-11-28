export interface Destination {
  id: string;
  title: string;
  region: string;
  price: number;
  image: string;
  description: string;
  features: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  image: string;
  category: string;
}

export interface SiteConfig {
  siteName: string;
  accentColor: string; // Hex code
  contactEmail: string;
}

export interface Stats {
  totalBookings: number;
  totalRevenue: number;
  siteVisits: number;
}
