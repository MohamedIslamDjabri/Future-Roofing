export interface NavLinkItem {
  label: string;
  href: string;
}

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
  icon: "globe" | "phone" | "mail";
}

export interface CompanyInfo {
  name: string;
  shortName: string;
  tagline: string;
  footerSummary: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  location: string;
  region: string;
  openingHours: string;
  openingHoursShort: string;
  experienceYears: string;
  logoSrc: string;
  logoAlt: string;
  copyrightText: string;
  ownershipStatement: string;
  serviceAreaLabel: string;
}

export interface PageMetaConfig {
  title: string;
  description: string;
}

export interface ServiceDetailFeature {
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  indexLabel: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  secondaryContactType: "phone" | "email";
  detailHeroIntro: string;
  whenToCallHeading: string;
  whenToCallItems: string[];
  approachHeading: string;
  approachIntro: string;
  approachSteps: ServiceDetailFeature[];
  materialsHeading: string;
  materialsNote: string;
  materialsList: string[];
  faqs: ServiceFaqItem[];
  seo: PageMetaConfig;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  icon: "phone" | "clipboard" | "fileText" | "home";
}

export type GalleryCategoryId = "all" | "roof-replacements" | "roof-repairs" | "guttering-roofline";

export interface GalleryCategory {
  id: GalleryCategoryId;
  label: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  cardTitle: string;
  category: Exclude<GalleryCategoryId, "all">;
  categoryLabel: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
  relatedServiceSlug: string;
}

export interface WhyChooseCard {
  indexLabel: string;
  title: string;
  description: string;
  icon: "history" | "mapPin" | "thumbsUp";
}

export interface QualityCommitment {
  title: string;
  description: string;
  icon: "gem" | "receipt" | "clock";
}

export interface TestimonialPlaceholder {
  id: string;
  message: string;
  authorLabel: string;
  categoryLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  reviewNote?: string;
}

export interface QuoteFormLabels {
  eyebrow: string;
  heading: string;
  subheading: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  postcodeLabel: string;
  postcodePlaceholder: string;
  serviceLabel: string;
  servicePlaceholder: string;
  descriptionLabel: string;
  descriptionPlaceholder: string;
  consentText: string;
  submitLabel: string;
  submittingLabel: string;
  privacyNote: string;
  successTitle: string;
  successEmailSentMessage: string;
  successEmailPendingMessage: string;
  successResetLabel: string;
  errorTitle: string;
  genericErrorMessage: string;
  validationMessages: {
    fullNameRequired: string;
    phoneRequired: string;
    phoneInvalid: string;
    emailRequired: string;
    emailInvalid: string;
    postcodeRequired: string;
    postcodeInvalid: string;
    descriptionRequired: string;
    consentRequired: string;
  };
}

export interface AiAssistantConfig {
  cardTitle: string;
  cardSubtitle: string;
  badgeText: string;
  floatingButtonLabel: string;
  closeLabel: string;
  chatTabLabel: string;
  voiceTabLabel: string;
  welcomeMessage: string;
  suggestedPrompts: string[];
  inputPlaceholder: string;
  sendLabel: string;
  orCallLabel: string;
  callButtonLabel: string;
  voiceHeading: string;
  voiceDescription: string;
  voiceStartLabel: string;
  voiceStopLabel: string;
  voiceListeningLabel: string;
  voiceProcessingLabel: string;
  voiceSpeakRepliesLabel: string;
  voiceUnsupportedNote: string;
  voiceRecordStartLabel: string;
  voiceRecordStopLabel: string;
  voiceFallbackHint: string;
  leadSubmittedTitle: string;
  leadDisclaimer: string;
  disclaimerShort: string;
  resetChatLabel: string;
  errorMessage: string;
  microphoneDeniedError: string;
}

export interface LeadPayload {
  fullName: string;
  phone: string;
  email: string;
  postcode: string;
  service?: string;
  projectDescription: string;
  preferredDetails?: string;
  consent: boolean;
  source: "quote_form" | "ai_chat" | "ai_voice";
  website?: string;
}

export interface InquiryApiResponse {
  ok: boolean;
  message: string;
  referenceId?: string;
  emailSent?: boolean;
  emailConfigured?: boolean;
  persisted?: boolean;
  dbConfigured?: boolean;
  fieldErrors?: Record<string, string>;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  leadSubmitted?: {
    referenceId?: string;
    fullName: string;
    service?: string;
    postcode: string;
    emailSent?: boolean;
    emailConfigured?: boolean;
    persisted?: boolean;
  };
  error?: boolean;
}
