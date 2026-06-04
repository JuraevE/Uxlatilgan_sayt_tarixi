export type Language = "en" | "uz";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface SectorInfo {
  id: string;
  title: string;
  subtitle: string;
  shortDesc: string;
  description: string;
  unsplash: string;
  facilities: string[];
  capabilities: string[];
  calculator: {
    title: string;
    description: string;
    inputs: {
      id: string;
      label: string;
      min: number;
      max: number;
      step: number;
      defaultValue: number;
      unit: string;
    }[];
    outputs: {
      label: string;
      formula: (vals: number[]) => number;
      decimals: number;
      unit: string;
    }[];
  };
}

export interface NewsItem {
  id: string;
  date: string;
  category: "wind" | "solar" | "biomass" | "transition" | "corporate";
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
}

export interface StatItem {
  value: string;
  label: string;
  desc: string;
}
