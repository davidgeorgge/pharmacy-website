import { PageId } from '../types';
import { ALL_SERVICES } from './services';
import { CONTACT_DATA } from './contact';
import { FAQ_ITEMS } from './faq';
import { SITE_META } from './meta';

export interface PageSEOMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: string;
  ogImage?: string;
  robots?: string;
  keywords?: string[];
}

const SITE_NAME = SITE_META.siteNameAr;
const SITE_DOMAIN = SITE_META.domain;
const DEFAULT_OG_IMAGE = SITE_META.defaultOgImage;

export const PAGE_SEO: Record<PageId, PageSEOMetadata> = {
  home: {
    title: `${SITE_NAME} | الرعاية الصيدلانية الشاملة والتمريض المنزلي بالمحلة الكبرى`,
    description: `صيدلية د. مينريت فائق رزق الله بالعباسي القديم بالمحلة الكبرى. استشارات صيدلانية صادقة، توفير نواقص الأدوية، تمريض منزلي متخصص، وتوصيل سريع للمنازل.`,
    canonicalPath: '/',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    keywords: [
      'صيدلية المحلة الكبرى',
      'دكتور مينريت فائق رزق الله',
      'تمريض منزلي المحلة',
      'نواقص الأدوية المحلة',
      'صيدلية العباسي المحلة',
      'توصيل أدوية المحلة',
    ],
  },
  services: {
    title: `خدماتنا الصيدلانية والتمريضية | ${SITE_NAME}`,
    description: `استعرض كافة خدماتنا: التمريض المنزلي، قياس السكر والضغط، توفير الأدوية النادرة، الاستشارات الصيدلانية، وتوصيل الأدوية بالمحلة الكبرى.`,
    canonicalPath: '/services',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    keywords: ['خدمات صيدلانية المحلة', 'تمريض منزلي', 'بحث عن دواء', 'توصيل روشتات المحلة'],
  },
  'service-detail': {
    title: `تفاصيل الخدمة الصيدلانية | ${SITE_NAME}`,
    description: `خدمات رعاية صحية وصيدلانية مخصصة لأهالي المحلة الكبرى تحت إشراف د. مينريت فائق رزق الله.`,
    canonicalPath: '/service',
    ogType: 'article',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
  },
  'home-nursing': {
    title: `خدمة التمريض المنزلي بالمحلة الكبرى | ${SITE_NAME}`,
    description: `تمريض منزلي متخصص بالمحلة الكبرى: تركيب محاليل، إعطاء حقن، غيار جروح، ومتابعة الضغط والسكر بالمنزل بأعلى معايير التعقيم والسلامة.`,
    canonicalPath: '/services/home-nursing',
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200',
    robots: 'index, follow',
    keywords: ['تمريض منزلي المحلة', 'تركيب محاليل بالمنزل', 'حقن بالمنزل المحلة', 'غيار جروح المحلة'],
  },
  'medicine-availability': {
    title: `الاستفسار عن توفر ونواقص الأدوية بالمحلة | ${SITE_NAME}`,
    description: `ابحث عن الأدوية النادرة والمستوردة ونواقص السوق. ارسل اسم الدواء أو صورة الروشتة وسنجيبك فورًا بمدى توفره وبدائله الآمنة.`,
    canonicalPath: '/services/medicine-availability',
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=1200',
    robots: 'index, follow',
    keywords: ['نواقص الأدوية المحلة', 'أدوية مستوردة المحلة', 'استفسار عن دواء', 'روشتة واتساب'],
  },
  delivery: {
    title: `خدمة توصيل الأدوية والروشتات للمنزل بالمحلة | ${SITE_NAME}`,
    description: `توصيل سريع وأمين للأدوية والمستلزمات الطبية لكافة أحياء المحلة الكبرى. ارسل روشتتك عبر الواتساب ويصلك الدواء فورًا.`,
    canonicalPath: '/services/delivery',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    keywords: ['توصيل أدوية المحلة', 'توصيل روشتة المحلة', 'دليفري صيدلية المحلة'],
  },
  products: {
    title: `المستلزمات الطبية والمنتجات | ${SITE_NAME}`,
    description: `مستحضرات التجميل المعتمدة، الفيتامينات، حفاضات وألبان الأطفال، وأجهزة قياس الضغط والسكر المنزلية بالمحلة الكبرى.`,
    canonicalPath: '/products',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    keywords: ['مستلزمات طبية المحلة', 'فيتامينات أصلية', 'أجهزة ضغط وسكر', 'ألبان أطفال المحلة'],
  },
  about: {
    title: `عن الصيدلية ود. مينريت فائق رزق الله | ${SITE_NAME}`,
    description: `تعرف على صيدلية د. مينريت فائق رزق الله بالمحلة الكبرى، رؤيتنا في التوعية الصحية ورسالتنا في تقديم استشارة صيدلانية أمينة ومخلصة.`,
    canonicalPath: '/about',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    keywords: ['دكتور مينريت فائق', 'عن صيدلية مينريت', 'صيدليات المحلة الكبرى'],
  },
  'why-us': {
    title: `لماذا يختارنا أهالي المحلة الكبرى؟ | ${SITE_NAME}`,
    description: `اكتشف المميزات والفروق الجوهرية: استشارة صادقة بدون مبالغة، البحث المخلص عن النواقص، سرعة الرد عبر الواتساب، وتمريض منزلي مدرب.`,
    canonicalPath: '/why-us',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    keywords: ['مميزات صيدلية مينريت', 'أفضل صيدلية بالمحلة', 'رعاية صيدلانية متكاملة'],
  },
  contact: {
    title: `تواصل معنا والموقع على الخريطة | ${SITE_NAME}`,
    description: `تواصل مع صيدلية د. مينريت فائق رزق الله بالعباسي القديم خلف مول إخوان خليل بالمحلة الكبرى. أرقام الهاتف والواتساب ومواعيد العمل.`,
    canonicalPath: '/contact',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    keywords: ['عنوان صيدلية مينريت', 'رقم صيدلية مينريت', 'عنوان العباسي القديم المحلة', 'خريطة صيدلية مينريت'],
  },
  faq: {
    title: `الأسئلة الشائعة والإرشادات الطبية | ${SITE_NAME}`,
    description: `إجابات فورية وشاملة حول التمريض المنزلي، حجز الأدوية النادرة، خدمة التوصيل، والتعليمات الصيدلانية لأهالي المحلة الكبرى.`,
    canonicalPath: '/faq',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
    keywords: ['أسئلة صيدلانية شائعة', 'استفسارات تمريض منزلي', 'إرشادات الأدوية'],
  },
  privacy: {
    title: `سياسة الخصوصية وحماية البيانات | ${SITE_NAME}`,
    description: `التزامنا الصارم بسرية البيانات الشخصية والروشتات الطبية الخاصة بالمرضى في صيدلية د. مينريت فائق رزق الله بالمحلة الكبرى.`,
    canonicalPath: '/privacy',
    ogType: 'website',
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
  },
  'not-found': {
    title: `الصفحة غير موجودة | ${SITE_NAME}`,
    description: `عذرًا، الصفحة التي تبحث عنها غير متاحة. يمكنك العودة للصفحة الرئيسية أو التواصل معنا عبر الواتساب.`,
    canonicalPath: '/404',
    ogType: 'website',
    robots: 'noindex, follow',
  },
};

/**
 * Get dynamic SEO metadata for any page or service slug
 */
export function getSEOMetadata(pageId: PageId, serviceSlug?: string): PageSEOMetadata {
  if (pageId === 'service-detail' && serviceSlug) {
    const service = ALL_SERVICES.find((s) => s.slug === serviceSlug);
    if (service) {
      return {
        title: `${service.titleAr} | ${SITE_NAME}`,
        description: `${service.shortDescAr} - خيارك الموثوق بالمحلة الكبرى.`,
        canonicalPath: `/services/${service.slug}`,
        ogType: 'article',
        ogImage: DEFAULT_OG_IMAGE,
        robots: 'index, follow',
        keywords: [service.titleAr, 'صيدلية المحلة الكبرى', 'خدمة صيدلانية المحلة'],
      };
    }
  }

  return PAGE_SEO[pageId] || PAGE_SEO['home'];
}

export function getFullCanonicalUrl(canonicalPath: string): string {
  const origin = typeof window !== 'undefined' ? window.location.origin : SITE_DOMAIN;
  const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  return `${origin}${cleanPath}`;
}

/**
 * Structured Data (JSON-LD) Generators
 */

// 1. LocalBusiness / Pharmacy Schema
export function getLocalBusinessSchema() {
  return {
    '@type': 'Pharmacy',
    '@id': `${SITE_DOMAIN}/#pharmacy`,
    name: 'صيدلية د. مينريت فائق رزق الله',
    alternateName: 'Dr. Menrit Faiq Rizkallah Pharmacy',
    url: SITE_DOMAIN,
    logo: DEFAULT_OG_IMAGE,
    image: DEFAULT_OG_IMAGE,
    telephone: CONTACT_DATA.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT_DATA.addressAr,
      addressLocality: 'المحلة الكبرى',
      addressRegion: 'الغربية',
      addressCountry: 'EG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '30.9700',
      longitude: '31.1650',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '09:00',
        closes: '01:00',
      },
    ],
    priceRange: '$$',
    areaServed: 'المحلة الكبرى وقراها المجاورة',
    hasMap: CONTACT_DATA.mapUrl,
  };
}

// 2. Organization Schema
export function getOrganizationSchema() {
  return {
    '@type': 'MedicalOrganization',
    '@id': `${SITE_DOMAIN}/#organization`,
    name: 'صيدلية د. مينريت فائق رزق الله',
    url: SITE_DOMAIN,
    logo: DEFAULT_OG_IMAGE,
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: CONTACT_DATA.phone,
      contactType: 'customer service',
      areaServed: 'المحلة الكبرى',
      availableLanguage: ['Arabic'],
    },
  };
}

// 3. FAQPage Schema
export function getFAQPageSchema() {
  return {
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.questionAr,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answerAr,
      },
    })),
  };
}

// 4. BreadcrumbList Schema
export function getBreadcrumbSchema(pageId: PageId, serviceSlug?: string) {
  const origin = typeof window !== 'undefined' ? window.location.origin : SITE_DOMAIN;
  const metadata = getSEOMetadata(pageId, serviceSlug);

  const items: { name: string; url: string }[] = [{ name: 'الرئيسية', url: `${origin}/` }];

  if (pageId !== 'home') {
    if (['service-detail', 'home-nursing', 'medicine-availability', 'delivery', 'products'].includes(pageId)) {
      items.push({ name: 'خدماتنا', url: `${origin}/services` });
    }

    let name = metadata.title.split('|')[0].trim();
    if (pageId === 'service-detail' && serviceSlug) {
      const s = ALL_SERVICES.find((serv) => serv.slug === serviceSlug);
      if (s) name = s.titleAr;
    } else if (pageId === 'home-nursing') name = 'التمريض المنزلي';
    else if (pageId === 'medicine-availability') name = 'الاستفسار عن دواء';
    else if (pageId === 'delivery') name = 'خدمة التوصيل';
    else if (pageId === 'products') name = 'المنتجات والمستلزمات';
    else if (pageId === 'about') name = 'من نحن';
    else if (pageId === 'why-us') name = 'لماذا نحن';
    else if (pageId === 'contact') name = 'تواصل معنا';
    else if (pageId === 'faq') name = 'الأسئلة الشائعة';
    else if (pageId === 'privacy') name = 'سياسة الخصوصية';

    items.push({ name, url: `${origin}${metadata.canonicalPath}` });
  }

  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// Full Structured Data Graph
export function getFullStructuredDataGraph(pageId: PageId, serviceSlug?: string) {
  const graph: Array<Record<string, unknown>> = [
    getLocalBusinessSchema(),
    getOrganizationSchema(),
    getBreadcrumbSchema(pageId, serviceSlug),
  ];

  // Include FAQPage on FAQ page or Homepage or Services
  if (pageId === 'faq' || pageId === 'home') {
    graph.push(getFAQPageSchema());
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  } as Record<string, unknown>;
}

