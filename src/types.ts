export type PageId =
  | 'home'
  | 'services'
  | 'service-detail'
  | 'home-nursing'
  | 'medicine-availability'
  | 'delivery'
  | 'products'
  | 'about'
  | 'why-us'
  | 'contact'
  | 'faq'
  | 'privacy'
  | 'not-found';

export interface ServiceItem {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  shortDescAr: string;
  shortDescEn: string;
  fullDescAr: string;
  fullDescEn: string;
  iconName: string;
  ctaTextAr: string;
  ctaTextEn: string;
  whatsappMessageAr: string;
  category: 'core' | 'additional';
}

export interface FAQItem {
  id: number;
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  category?: string;
}

export interface Differentiator {
  id: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  iconName: string;
}

export interface TeamMember {
  id: string;
  nameAr: string;
  nameEn: string;
  roleAr: string;
  roleEn: string;
  image: string;
}

export interface ContactInfo {
  phone: string;
  displayPhone: string;
  whatsapp: string;
  displayWhatsapp: string;
  addressAr: string;
  addressEn: string;
  hoursAr: string;
  hoursEn: string;
  mapUrl: string;
  governorateAr?: string;
  cityAr?: string;
  districtAr?: string;
  landmarkAr?: string;
  email?: string;
}

export interface Testimonial {
  id: string;
  authorAr: string;
  roleOrLocationAr: string;
  commentAr: string;
  rating: number;
  serviceTagAr?: string;
  dateAr?: string;
}

