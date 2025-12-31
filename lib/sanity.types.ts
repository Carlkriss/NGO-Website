import { SanityImageSource } from "@sanity/image-url/lib/types/types";

export interface Home {
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  heroImage: SanityImageSource;
  aboutTitle: string;
  aboutContent: any[];
  aboutImage: SanityImageSource;
  missionTitle: string;
  missionContent: string;
  missionPoints: MissionPoint[];
  howToHelpTitle: string;
  howToHelpSubtitle: string;
  helpOptions: HelpOption[];
  stats: Stat[];
  ctaTitle: string;
  ctaSubtitle: string;
  ctaPrimaryButton: string;
  ctaSecondaryButton: string;
}

export interface MissionPoint {
  title: string;
  description: string;
}

export interface HelpOption {
  title: string;
  description: string;
  link: string;
  icon: string;
}

export interface Stat {
  number: string;
  label: string;
  icon: string;
}

export interface About {
  heroTitle: string;
  heroSubtitle: string;
  storyTitle: string;
  storyContent: any[];
  storyImage: SanityImageSource;
  valuesTitle: string;
  valuesSubtitle: string;
  values: Value[];
  stats: Stat[];
}

export interface Value {
  title: string;
  description: string;
  icon: string;
}

export interface Program {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt: string;
  mainImage: SanityImageSource;
  body: any[];
}

export interface WhatWeDo {
  _id: string;
  title: string;
  slug: string;
  icon: string;
  description: string;
  image: SanityImageSource;
  beneficiaries: string;
  impact: string;
  activities: string[];
  order: number;
}

export interface Gallery {
  _id: string;
  title: string;
  image: SanityImageSource;
  category: string;
  description: string;
  order: number;
}

export interface Testimonial {
  _id: string;
  name: string;
  role: string;
  content: string;
  image: SanityImageSource;
  rating: number;
  featured: boolean;
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  author: string;
  publishedAt: string;
  excerpt: string;
  mainImage: SanityImageSource;
  category: string;
  body?: any[];
  tags: string[];
}

export interface Volunteer {
  _id: string;
  title: string;
  slug: string;
  description: string;
  requirements: string[];
  location: string;
  commitment: string;
  category: string;
}

export interface Contact {
  email: string;
  phone: string;
  address: string;
  socialMedia: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
  officeHours: string;
}

export interface Donate {
  heroTitle: string;
  heroSubtitle: string;
  donationMethods: DonationMethod[];
  impactAreas: ImpactArea[];
  bankDetails: BankDetails;
}

export interface DonationMethod {
  title: string;
  description: string;
  details: string;
  icon: string;
}

export interface ImpactArea {
  title: string;
  description: string;
  amount: string;
}

export interface BankDetails {
  bankName: string;
  accountName: string;
  accountNumber: string;
}

export interface Team {
  _id: string;
  name: string;
  role: string;
  photo: SanityImageSource;
  bio: any[];
}
