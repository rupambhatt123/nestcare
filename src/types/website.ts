export interface SocialLinks {
  facebook?: string;
  instagram?: string;
  whatsapp?: string;
  youtube?: string;
  [key: string]: string | undefined;
}

export interface NavLink {
  title: string;
  path: string;
  children?: NavLink[];
}

export interface TopbarVariant {
  address: string;
  phone: string;
  email: string;
  quoteButtonText: string;
  quoteButtonLink: string;
}

export interface HeaderVariant {
  logo: string;
  navLinks: NavLink[];
  ctaButton: {
    text: string;
    path: string;
  };
}

export interface FooterVariant {
  logo?: string;
  about: string;
  location: string;
  phone: string;
  email: string;
  copyright: string;
  privacyPolicyLabel: string;
  privacyPolicyHref: string;
  termsLabel: string;
  termsHref: string;
  poweredByLabel: string;
  poweredByBrand: string;
  poweredByHref: string;
}

export interface PageBannerItem {
  title: string;
  titleHighlight?: string;
  currentLabel: string;
}

export interface PageBannerVariant {
  homeLabel: string;
  homeHref: string;
  pages: {
    about: PageBannerItem;
    services: PageBannerItem;
    offers: PageBannerItem;
    cities: PageBannerItem;
    blog: PageBannerItem;
    gallery: PageBannerItem;
    contact: PageBannerItem;
    quote: PageBannerItem;
    book: PageBannerItem;
    checkout: PageBannerItem;
    myBookings: PageBannerItem;
    faq: PageBannerItem;
    privacyPolicy: PageBannerItem;
    terms: PageBannerItem;
    [key: string]: PageBannerItem;
  };
}

export interface BannerButton {
  label: string;
  href: string;
}

export interface BannerVariant {
  badge: string;
  titleLine1: string;
  titleHighlight: string;
  titleLine2: string;
  description: string;
  backgroundImage: string;
  buttons: BannerButton[];
}

export interface AboutVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  experienceYears: string;
  experienceLabel: string;
}

export interface ServiceQuickStat {
  topLabel: string;
  label: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  priceFrom: string;
  image: string;
  secondaryImage?: string;
  checklistImage?: string;
  heading: string;
  headingHighlight?: string;
  desc1: string;
  overviewTitle: string;
  desc2: string;
  desc3?: string;
  quickStats?: ServiceQuickStat[];
  benefitsTitle?: string;
  benefits?: string[];
  checklistTitle: string;
  keyBenefits: string[];
  idealFor?: string[];
  processTitle?: string;
  processSubtitle?: string;
  processSteps?: ServiceProcessStep[];
}

export interface ServiceDetailLayout {
  sidebarTitle: string;
  startingPriceLabel: string;
  helpCardImage: string;
  helpCardTitle: string;
  helpCardSubtitle: string;
  helpCardDescription: string;
  helpCardCtaText: string;
}

export interface ServicesVariant {
  badge: string;
  title: string;
  description: string;
  detailLayout: ServiceDetailLayout;
  items: ServiceItem[];
}

export interface WhyChooseUsFeature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface WhyChooseUsVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  image: string;
  features: WhyChooseUsFeature[];
}

export interface OfferItem {
  id: number;
  title: string;
  subtitle: string;
  price: string;
  originalPrice?: string;
  tag?: string;
  image: string;
  ctaHref: string;
}

export interface OffersVariant {
  badge: string;
  title: string;
  description: string;
  ctaText: string;
  viewAllText?: string;
  viewAllHref?: string;
  items: OfferItem[];
}

export interface CityItem {
  slug: string;
  name: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  summary: string;
  description: string;
  highlights: string[];
}

export interface CitiesVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  cardCtaText: string;
  backLinkText: string;
  detailTitlePrefix: string;
  branchCardTitle: string;
  highlightsTitle: string;
  bookButtonHref: string;
  bookButtonTextPrefix: string;
  items: CityItem[];
}

export interface GalleryCategory {
  label: string;
  value: string;
}

export interface GalleryItem {
  id: number;
  category: string;
  title: string;
  description: string;
  image: string;
}

export interface GalleryVariant {
  badge: string;
  title: string;
  description: string;
  categories: GalleryCategory[];
  items: GalleryItem[];
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  image: string;
  review: string;
  rating: number;
}

export interface TestimonialsVariant {
  badge: string;
  title: string;
  items: TestimonialItem[];
}

export interface BlogProTip {
  title: string;
  description: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  category?: string;
  readTime?: string;
  title: string;
  summary: string;
  date: string;
  author: string;
  image: string;
  galleryImages?: string[];
  relatedServiceLabel?: string;
  relatedServiceHref?: string;
  content?: string[];
  takeawaysTitle?: string;
  keyTakeaways?: string[];
  tipsTitle?: string;
  tipsSubtitle?: string;
  proTips?: BlogProTip[];
}

export interface BlogDetailLayout {
  sidebarTitle: string;
  defaultCategory: string;
  backLinkText: string;
  takeawaysTitle: string;
  tipsTitle: string;
  tipsSubtitle: string;
  helpCardImage: string;
  helpCardTitle: string;
  helpCardSubtitle: string;
  helpCardDescription: string;
  helpCardCtaText: string;
  helpCardCtaHref: string;
}

export interface BlogVariant {
  badge: string;
  title: string;
  description: string;
  detailLayout?: BlogDetailLayout;
  posts: BlogPost[];
}

export interface QuoteFeature {
  title: string;
  description: string;
}

export interface QuoteVariant {
  badge: string;
  title: string;
  description: string;
  features: QuoteFeature[];
  callPrompt: string;
  callSubprompt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqVariant {
  badge: string;
  title: string;
  description: string;
  sidebarImage: string;
  supportCard: {
    title: string;
    subtitle: string;
    phone: string;
    email: string;
  };
  items: FaqItem[];
}

export interface ContactVariant {
  badge: string;
  title: string;
  description: string;
  office: {
    title: string;
    address: string;
  };
  call: {
    title: string;
    phone: string;
  };
  email: {
    title: string;
    email: string;
    note: string;
  };
  mapLocation: {
    embedUrl: string;
    label: string;
  };
}

export interface LegalClause {
  heading: string;
  body: string;
}

export interface LegalVariant {
  badge: string;
  title: string;
  lastUpdated: string;
  intro: string;
  clauses: LegalClause[];
}

export interface TemplateComponentEntry {
  key: string;
  component: string;
}

export interface PageConfig {
  components: TemplateComponentEntry[];
}

export interface TemplateConfig {
  shared: {
    Topbar: string;
    Header: string;
    Footer: string;
  };
  pages: {
    home: PageConfig;
    about: PageConfig;
    services: PageConfig;
    serviceDetail: PageConfig;
    offers: PageConfig;
    gallery: PageConfig;
    blog: PageConfig;
    blogDetail: PageConfig;
    contact: PageConfig;
    quote: PageConfig;
    book: PageConfig;
    checkout: PageConfig;
    myBookings: PageConfig;
    cities: PageConfig;
    faq: PageConfig;
    privacyPolicy: PageConfig;
    terms: PageConfig;
    [key: string]: PageConfig;
  };
}

export interface WebsiteData {
  common: {
    siteName: string;
    tagline: string;
    phone: string;
    email: string;
    address: string;
    socialLinks: SocialLinks;
  };
  categories: {
    HomeServices: {
      templateComponents: {
        "template-1": TemplateConfig;
        [key: string]: TemplateConfig;
      };
      sections: {
        Topbar: { variants: { NestTopbar1: TopbarVariant } };
        Header: { variants: { NestHeader1: HeaderVariant } };
        PageBanners: { variants: { NestPageBanner1: PageBannerVariant } };
        Banner: { variants: { NestBanner1: BannerVariant } };
        About: { variants: { NestAbout1: AboutVariant } };
        Services: { variants: { NestServices1: ServicesVariant } };
        WhyChooseUs: { variants: { NestWhyChooseUs1: WhyChooseUsVariant } };
        Offers: { variants: { NestOffers1: OffersVariant } };
        Cities: { variants: { NestCities1: CitiesVariant } };
        Gallery: { variants: { NestGallery1: GalleryVariant } };
        Testimonials: { variants: { NestTestimonials1: TestimonialsVariant } };
        Blog: { variants: { NestBlog1: BlogVariant } };
        Quote: { variants: { NestQuote1: QuoteVariant } };
        FAQ: { variants: { NestFAQ1: FaqVariant } };
        Contact: { variants: { NestContact1: ContactVariant } };
        PrivacyPolicy: { variants: { NestPrivacyPolicy1: LegalVariant } };
        Terms: { variants: { NestTerms1: LegalVariant } };
        Footer: { variants: { NestFooter1: FooterVariant } };
      };
    };
  };
}