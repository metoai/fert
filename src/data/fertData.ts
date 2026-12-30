export type Lang = 'am' | 'en';

export interface LocalizedText {
  am: string;
  en: string;
}

export type WorkCategory = 'commercial' | 'reels' | 'product';

export interface VideoWorkItem {
  id: string;
  category: WorkCategory;
  title: LocalizedText;
  client: LocalizedText;
  sector: LocalizedText;
  duration: string;
  deliverableNote: LocalizedText;
  videoKey: string;
  posterKey: string;
  videoUrlOverride?: string;
  posterUrlOverride?: string;
}

export type SocialPlatform = 'TikTok' | 'Instagram Reels' | 'YouTube Shorts' | 'Facebook';

export interface ViralPostItem {
  id: string;
  platform: SocialPlatform;
  title: LocalizedText;
  viewsBadge: string;
  engagementBadge: string;
  contextNote: LocalizedText;
  outboundUrl: string;
  videoKey: string;
  posterKey: string;
  videoUrlOverride?: string;
  posterUrlOverride?: string;
}

export interface ManagedAccountItem {
  id: string;
  brandName: LocalizedText;
  handle: string;
  primaryPlatform: string;
  growthMetric: string;
  growthLabel: LocalizedText;
  cadenceMetric: string;
  cadenceLabel: LocalizedText;
  formatMix: LocalizedText;
  profileUrl: string;
}

export interface TestimonialItem {
  id: string;
  ownerName: LocalizedText;
  role: LocalizedText;
  businessName: LocalizedText;
  outcomeBadge: LocalizedText;
  quote: LocalizedText;
}

export type PackageGemId = 'opal' | 'ruby' | 'diamond';

export interface PackageTier {
  id: PackageGemId;
  name: LocalizedText;
  priceEtb: LocalizedText;
  videoCount: number;
  featured?: boolean;
  items: LocalizedText[];
}

export interface ActiveVideoPreview {
  title: string;
  subtitle: string;
  videoUrl: string;
  posterUrl: string;
  deliverableNote: string;
  expectedPath: string;
}

const r2Base = (import.meta.env.VITE_R2_PUBLIC_URL ?? '').replace(/\/+$/, '');

export function resolveR2Asset(key: string, localFallback?: string): string {
  if (r2Base && key.trim()) {
    const cleanKey = key.replace(/^\/+/, '');
    return `${r2Base}/${cleanKey}`;
  }
  if (localFallback && localFallback.trim()) {
    return localFallback.trim();
  }
  return '';
}

export const AGENCY_CONFIG = {
  brandName: 'FERT CREATIVES',
  handle: '@fertcreatives',
  email: 'hello@fertcreatives.com',
  contactPhoneDisplay: import.meta.env.VITE_CONTACT_PHONE || '+251-9XX-XXX-XXX',
  contactPhoneHref: `tel:${(import.meta.env.VITE_CONTACT_PHONE || '+251-9XX-XXX-XXX').replace(/\s+/g, '')}`,
  supabaseFunctionUrl: (import.meta.env.VITE_SUPABASE_FUNCTION_URL ?? '').trim(),
  supabaseAnonKey: (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim(),
  showreel: {
    videoKey: 'videos/showreel-2026.mp4',
    posterKey: 'posters/showreel-2026.jpg',
    videoUrlOverride: import.meta.env.VITE_R2_SHOWREEL_VIDEO_URL || '',
    posterUrlOverride: import.meta.env.VITE_R2_SHOWREEL_POSTER_URL || '',
    duration: '0:42',
  },
  socialLinks: [
    { label: 'TikTok', url: 'https://www.tiktok.com/@fertcreatives' },
    { label: 'Instagram', url: 'https://www.instagram.com/fertcreatives' },
    { label: 'YouTube', url: 'https://www.youtube.com/@fertcreatives' },
    { label: 'Facebook', url: 'https://www.facebook.com/fertcreatives' },
  ],
};

export const UI_COPY = {
  nav: {
    works: { am: 'ስራዎቻችን', en: 'Works' },
    viral: { am: 'ቫይራል ስራዎች', en: 'Viral' },
    growth: { am: 'የገጽ እድገት', en: 'Growth' },
    trust: { am: 'አስተያየቶች', en: 'Testimonials' },
    packages: { am: 'ፓኬጆች', en: 'Packages' },
    cta: { am: 'ፕሮጀክት ይጀምሩ', en: 'Start a Brief' },
    menuOpen: { am: 'ሜኑ ክፈት', en: 'Open menu' },
    menuClose: { am: 'ሜኑ ዝጋ', en: 'Close menu' },
  },
  hero: {
    eyebrow: {
      am: 'FERT CREATIVES',
      en: 'FERT CREATIVES',
    },
    headlineLead: {
      am: 'ከሀሳብ እስከ ህትመት',
      en: 'From Concept to Publish',
    },
    typedPhrases: {
      am: [
        'የሶሻል ሚዲያ ቪዲዮ',
        'ተፅዕኖ ፈጣሪ ግራፊክስ',
        'ሙሉ የገጽ አስተዳደር',
      ],
      en: [
        'Social Media Videos',
        'Brand & Social Graphics',
        'Full Channel Management',
      ],
    },
    subheadline: {
      am: 'ብራንድዎን እንደ ፈርጥ የሚያበሩ ቪዲዮዎች፣ ግራፊክስ እና ሙሉ የገጽ አስተዳደር።',
      en: 'Crafted like a gem — social video, graphics, and full channel management.',
    },
    primaryCta: { am: 'ፕሮጀክት ይጀምሩ', en: 'Start a Brief' },
    secondaryCta: { am: 'ስራዎቻችንን ይመልከቱ', en: 'View Work' },
    scrollCue: { am: 'ይመልከቱ', en: 'Scroll' },
  },
  rail: {
    prev: { am: 'ቀዳሚ', en: 'Previous' },
    next: { am: 'ቀጣይ', en: 'Next' },
  },
  works: {
    eyebrow: { am: 'የተመረጡ ፈርጦች', en: 'Cut Pieces' },
    title: { am: 'ጥራት ያላቸው ስራዎች', en: 'Quality Production' },
    lead: {
      am: 'ለብራንዶች የተቀረጹ የማስታወቂያና የሶሻል ሚዲያ ቪዲዮዎች።',
      en: 'Selected commercials, product films, and social video productions.',
    },
    tapToPlay: { am: 'ቪዲዮውን ይክፈቱ', en: 'Tap to Play' },
  },
  viral: {
    eyebrow: { am: 'ከፍተኛ ተደራሽነት', en: 'Viral Reach' },
    title: { am: 'ቫይራል ስራዎች', en: 'Viral Posts' },
    lead: {
      am: 'በተለያዩ መድረኮች በብዙ ሺዎች እና ሚሊዮኖች የታዩ ቪዲዮዎች።',
      en: 'Top-performing short-form videos with direct platform links.',
    },
    openPlatform: { am: 'በመድረኩ ይመልከቱ', en: 'View Post' },
    tapPreview: { am: 'ቅድመ እይታ', en: 'Preview' },
  },
  growth: {
    eyebrow: { am: 'የገጽ አስተዳደር', en: 'Managed Channels' },
    title: { am: 'ያሳደግናቸው ገጾች', en: 'Accounts We Grow' },
    lead: {
      am: 'ወጥ በሆነ ይዘትና ስትራቴጂ ያደጉ የደንበኞቻችን ገጾች።',
      en: 'Client accounts built on steady cadence and clear format strategy.',
    },
    formatLabel: { am: 'ይዘት', en: 'Formats' },
    visitProfile: { am: 'ገጹን ይጎብኙ', en: 'Visit Channel' },
  },
  testimonials: {
    eyebrow: { am: 'የደንበኞች ድምፅ', en: 'Client Voices' },
    title: { am: 'ደንበኞቻችን ምን ይላሉ', en: 'Owner Testimonials' },
    lead: {
      am: 'አብረውን ከሰሩ የንግድ ባለቤቶች የተሰጡ አስተያየቶች።',
      en: 'Perspectives from founders and business owners.',
    },
  },
  packages: {
    eyebrow: { am: 'የፈርጥ ፓኬጆች', en: 'Gem Tiers' },
    title: { am: 'ወርሃዊ ፓኬጆች', en: 'Monthly Packages' },
    lead: {
      am: 'ለብራንድዎ ደረጃ የተቀረጹ ወርሃዊ የፈርጥ አማራጮች።',
      en: 'Monthly gem tiers crafted for every stage of growth.',
    },
    selectCta: { am: 'ፓኬጁን ይምረጡ', en: 'Select Package' },
    selectedCta: { am: 'ተመርጧል', en: 'Selected' },
  },
  contact: {
    eyebrow: { am: 'አብረን እንስራ', en: 'Contact' },
    title: { am: 'ፕሮጀክትዎን ይጀምሩ', en: 'Start Your Project' },
    lead: {
      am: 'ብራንድዎን እና የመረጡትን ፓኬጅ ይላኩልን።',
      en: 'Share your brand and preferred package.',
    },
    phoneLabel: { am: 'ስልክ', en: 'Phone' },
    emailLabel: { am: 'ኢሜይል', en: 'Email' },
    handleLabel: { am: 'ሶሻል ሚዲያ', en: 'Social' },
    form: {
      nameLabel: { am: 'ስምዎ', en: 'Name' },
      namePlaceholder: { am: 'ሙሉ ስምዎ', en: 'Your name' },
      brandLabel: { am: 'የብራንድ ስም', en: 'Brand' },
      brandPlaceholder: { am: 'የድርጅቱ ወይም የብራንዱ ስም', en: 'Brand name' },
      contactLabel: { am: 'ስልክ ወይም ቴሌግራም', en: 'Phone or Telegram (@)' },
      contactPlaceholder: { am: '+251-9XX-XXX-XXX', en: '+251-9XX-XXX-XXX' },
      packageLabel: { am: 'የመረጡት ፓኬጅ', en: 'Package' },
      packageCustomOption: { am: 'ሌላ / ልዩ ስምምነት', en: 'Custom Quote' },
      briefLabel: { am: 'አጭር መልዕክት', en: 'Brief' },
      briefPlaceholder: {
        am: 'ስለ ስራው በአጭሩ ይግለጹልን...',
        en: 'Project goals and timeline...',
      },
      submitBtn: { am: 'ይላኩ', en: 'Send Brief' },
      submittingBtn: { am: 'በመላክ ላይ...', en: 'Sending...' },
      successMsg: {
        am: 'መልዕክትዎ ደርሶናል። በቅርቡ መልስ እንሰጥዎታለን።',
        en: 'Brief received. We will follow up shortly.',
      },
      fallbackMsg: {
        am: 'መልዕክትዎ ተዘጋጅቷል። በኢሜይል ለመላክ ከታች ይጫኑ።',
        en: 'Your brief is ready. Click below to send via email.',
      },
      fallbackEmailAction: { am: 'በኢሜይል ይላኩ', en: 'Send via Email' },
      errorMsg: {
        am: 'መላክ አልተቻለም። እባክዎ በስልክ ወይም በኢሜይል ያግኙን።',
        en: 'Could not submit. Please retry or contact us directly.',
      },
      validationMsg: {
        am: 'እባክዎ ስምዎን፣ የብራንድ ስምዎን እና ስልክ/ቴሌግራምዎን ያስገቡ።',
        en: 'Please fill in your name, brand, and phone or Telegram.',
      },
    },
    footerRights: {
      am: 'FERT CREATIVES · መብቱ በህግ የተጠበቀ ነው።',
      en: 'FERT CREATIVES · All rights reserved.',
    },
  },
  modal: {
    close: { am: 'ዝጋ', en: 'Close' },
    slotPendingTitle: {
      am: 'የቪዲዮ ቅድመ እይታ',
      en: 'Video Preview',
    },
    slotPendingDesc: {
      am: 'ቪዲዮው ወደ R2 ሲጫን እዚህ በቀጥታ ይከፈታል።',
      en: 'Plays on tap once mapped to Cloudflare R2.',
    },
  },
};

export const WORKS_DATA: VideoWorkItem[] = [
  {
    id: 'work-comm-01',
    category: 'commercial',
    title: {
      am: 'የበዓል ብራንድ ማስታወቂያ',
      en: 'Seasonal Brand Commercial',
    },
    client: { am: 'ዘመን ልዩ ቡና', en: 'Zemen Roasters' },
    sector: { am: 'ምግብ እና መጠጥ', en: 'Coffee' },
    duration: '1:01',
    deliverableNote: {
      am: 'ዋና ማስታወቂያ እና አጫጭር ሪልሶች',
      en: 'Main spot + vertical cutdowns',
    },
    videoKey: 'works/commercial-01.mp4',
    posterKey: 'posters/commercial-01.jpg',
    videoUrlOverride: '/previews/work-1.mp4',
    posterUrlOverride: '/posters/work-1.jpg',
  },
  {
    id: 'work-reel-01',
    category: 'reels',
    title: {
      am: 'የብራንድ ታሪክ ሪልስ',
      en: 'Brand Story Reel',
    },
    client: { am: 'ናርዶስ ፋሽን', en: 'Nardos Atelier' },
    sector: { am: 'ፋሽን', en: 'Fashion' },
    duration: '0:28',
    deliverableNote: {
      am: 'ሪልስ እና የጽሑፍ ዲዛይን',
      en: 'Reel + title graphics',
    },
    videoKey: 'works/reels-01.mp4',
    posterKey: 'posters/reels-01.jpg',
    videoUrlOverride: '/previews/work-2.mp4',
    posterUrlOverride: '/posters/work-2.jpg',
  },
  {
    id: 'work-prod-01',
    category: 'product',
    title: {
      am: 'የውበት ምርት ማስታወቂያ',
      en: 'Skincare Product Reveal',
    },
    client: { am: 'ሉሲ ቦታኒካልስ', en: 'Lucy Botanicals' },
    sector: { am: 'ውበት', en: 'Skincare' },
    duration: '0:31',
    deliverableNote: {
      am: 'የምርት ቪዲዮ እና ካሮሴል',
      en: 'Product film + carousel',
    },
    videoKey: 'works/product-01.mp4',
    posterKey: 'posters/product-01.jpg',
    videoUrlOverride: '/previews/work-3.mp4',
    posterUrlOverride: '/posters/work-3.jpg',
  },
  {
    id: 'work-comm-02',
    category: 'commercial',
    title: {
      am: 'የክፍያ መተግበሪያ ማስታወቂያ',
      en: 'Fintech Launch Campaign',
    },
    client: { am: 'ብርሃን ፔይ', en: 'Birhan Pay' },
    sector: { am: 'ፊንቴክ', en: 'Fintech' },
    duration: '0:33',
    deliverableNote: {
      am: 'የማስጀመሪያ ዘመቻ ቪዲዮ',
      en: 'Launch film + motion graphics',
    },
    videoKey: 'works/commercial-02.mp4',
    posterKey: 'posters/commercial-02.jpg',
    videoUrlOverride: '/previews/work-4.mp4',
    posterUrlOverride: '/posters/work-4.jpg',
  },
  {
    id: 'work-reel-02',
    category: 'reels',
    title: {
      am: 'የምግብና መስተንግዶ ሪልስ',
      en: 'Signature Dish Reel',
    },
    client: { am: 'ዋርካ ኪችን', en: 'Warka Kitchen' },
    sector: { am: 'ምግብ', en: 'Dining' },
    duration: '0:28',
    deliverableNote: {
      am: 'ሳምንታዊ ሪልስ እና ሜኑ ዲዛይን',
      en: 'Weekly reels + menu graphics',
    },
    videoKey: 'works/reels-02.mp4',
    posterKey: 'posters/reels-02.jpg',
    videoUrlOverride: '/previews/work-2.mp4',
    posterUrlOverride: '/posters/work-2.jpg',
  },
  {
    id: 'work-prod-02',
    category: 'product',
    title: {
      am: 'የቆዳ ውጤቶች ማስታወቂያ',
      en: 'Leather Goods Showcase',
    },
    client: { am: 'ሸገር ክራፍት', en: 'Sheger Craft' },
    sector: { am: 'ችርቻሮ', en: 'Retail' },
    duration: '0:33',
    deliverableNote: {
      am: 'የምርት ቪዲዮ እና ፖስተሮች',
      en: 'Product showcase + campaign posts',
    },
    videoKey: 'works/product-02.mp4',
    posterKey: 'posters/product-02.jpg',
    videoUrlOverride: '/previews/work-4.mp4',
    posterUrlOverride: '/posters/work-4.jpg',
  },
  {
    id: 'work-comm-03',
    category: 'commercial',
    title: {
      am: 'የውስጥ ዲዛይን ብራንድ ቪዲዮ',
      en: 'Interior Brand Film',
    },
    client: { am: 'አዋሽ ሊቪንግ', en: 'Awash Living' },
    sector: { am: 'ዲዛይን', en: 'Interiors' },
    duration: '1:01',
    deliverableNote: {
      am: 'ብራንድ ቪዲዮ እና ሾርትስ',
      en: 'Brand film + YouTube Shorts',
    },
    videoKey: 'works/commercial-03.mp4',
    posterKey: 'posters/commercial-03.jpg',
    videoUrlOverride: '/previews/work-1.mp4',
    posterUrlOverride: '/posters/work-1.jpg',
  },
  {
    id: 'work-reel-03',
    category: 'reels',
    title: {
      am: 'የስፖርትና ጤና ክለብ ሪልስ',
      en: 'Athletic Club Reel',
    },
    client: { am: 'ፒክ ፐርፎርማንስ', en: 'Peak Performance' },
    sector: { am: 'ስፖርት', en: 'Wellness' },
    duration: '0:31',
    deliverableNote: {
      am: 'ሪልስ እና የማህበራዊ ሚዲያ ዲዛይን',
      en: 'Vertical reel + promo graphics',
    },
    videoKey: 'works/reels-03.mp4',
    posterKey: 'posters/reels-03.jpg',
    videoUrlOverride: '/previews/work-3.mp4',
    posterUrlOverride: '/posters/work-3.jpg',
  },
];

export const VIRAL_POSTS_DATA: ViralPostItem[] = [
  {
    id: 'viral-01',
    platform: 'TikTok',
    title: {
      am: 'ትኩረት የሳበ የቡና ቅምሻ',
      en: 'First-Sip Question Hook',
    },
    viewsBadge: '1.4M+ Views',
    engagementBadge: '8.9% ER',
    contextNote: {
      am: 'በመጀመሪያዎቹ 2 ሰከንዶች ትኩረት የሳበ አጭር ቪዲዮ።',
      en: 'Opening hook drove high organic shares.',
    },
    outboundUrl: 'https://www.tiktok.com/@fertcreatives',
    videoKey: 'viral/viral-01.mp4',
    posterKey: 'posters/viral-01.jpg',
    videoUrlOverride: '/previews/work-4.mp4',
    posterUrlOverride: '/posters/work-4.jpg',
  },
  {
    id: 'viral-02',
    platform: 'Instagram Reels',
    title: {
      am: 'ከንድፍ እስከ ተጠናቀቀ ምርት',
      en: 'Design to Final Craft',
    },
    viewsBadge: '680K+ Views',
    engagementBadge: '11.4K Saves',
    contextNote: {
      am: 'ግልጽ የለውጥ ሂደት እና ቀጥተኛ የደንበኛ መልዕክቶች።',
      en: 'Crisp before/after pacing converted directly to DMs.',
    },
    outboundUrl: 'https://www.instagram.com/fertcreatives',
    videoKey: 'viral/viral-02.mp4',
    posterKey: 'posters/viral-02.jpg',
    videoUrlOverride: '/previews/work-2.mp4',
    posterUrlOverride: '/posters/work-2.jpg',
  },
  {
    id: 'viral-03',
    platform: 'YouTube Shorts',
    title: {
      am: 'የምርት አቀራረብ ምክሮች',
      en: '3 Packaging Fixes',
    },
    viewsBadge: '420K+ Views',
    engagementBadge: '94% Retention',
    contextNote: {
      am: 'አጭርና ግልጽ ትምህርታዊ አቀራረብ እስከ መጨረሻ ያስቆየ።',
      en: 'Short visual breakdown held retention to the end.',
    },
    outboundUrl: 'https://www.youtube.com/@fertcreatives',
    videoKey: 'viral/viral-03.mp4',
    posterKey: 'posters/viral-03.jpg',
    videoUrlOverride: '/previews/work-3.mp4',
    posterUrlOverride: '/posters/work-3.jpg',
  },
  {
    id: 'viral-04',
    platform: 'Facebook',
    title: {
      am: 'የደንበኞች እውነተኛ ግብረመልስ',
      en: 'Customer Reaction Story',
    },
    viewsBadge: '530K+ Views',
    engagementBadge: '4.6K Shares',
    contextNote: {
      am: 'ተፈጥሯዊ የደንበኛ ምላሽ በስፋት የተጋራ።',
      en: 'Genuine customer reaction shared widely by community.',
    },
    outboundUrl: 'https://www.facebook.com/fertcreatives',
    videoKey: 'viral/viral-04.mp4',
    posterKey: 'posters/viral-04.jpg',
    videoUrlOverride: '/previews/work-1.mp4',
    posterUrlOverride: '/posters/work-1.jpg',
  },
];

export const ACCOUNTS_GROWTH_DATA: ManagedAccountItem[] = [
  {
    id: 'acc-01',
    brandName: { am: 'ዘመን ልዩ ቡና', en: 'Zemen Roasters' },
    handle: '@zemenroasters',
    primaryPlatform: 'TikTok · Instagram',
    growthMetric: '+48.5K',
    growthLabel: { am: 'አዲስ ተከታዮች', en: 'New Followers' },
    cadenceMetric: '5x / wk',
    cadenceLabel: { am: 'በሳምንት', en: 'Weekly Cadence' },
    formatMix: {
      am: 'ሪልስ · ካሮሴል · ስቶሪ',
      en: 'Reels · Carousels · Stories',
    },
    profileUrl: 'https://www.instagram.com/fertcreatives',
  },
  {
    id: 'acc-02',
    brandName: { am: 'ሉሲ ቦታኒካልስ', en: 'Lucy Botanicals' },
    handle: '@lucybotanicals',
    primaryPlatform: 'Instagram · TikTok',
    growthMetric: '3.8x',
    growthLabel: { am: 'የእይታ ጭማሪ', en: 'Reach Lift' },
    cadenceMetric: '4x / wk',
    cadenceLabel: { am: 'በሳምንት', en: 'Weekly Cadence' },
    formatMix: {
      am: 'ምርት ቪዲዮ · ግራፊክስ',
      en: 'Product Reels · Graphics',
    },
    profileUrl: 'https://www.tiktok.com/@fertcreatives',
  },
  {
    id: 'acc-03',
    brandName: { am: 'ብርሃን ፔይ', en: 'Birhan Pay' },
    handle: '@birhanpay',
    primaryPlatform: 'YouTube · Facebook · IG',
    growthMetric: '2.1M+',
    growthLabel: { am: 'የ3 ወር እይታ', en: 'Quarterly Views' },
    cadenceMetric: '6x / wk',
    cadenceLabel: { am: 'በሳምንት', en: 'Weekly Cadence' },
    formatMix: {
      am: 'አጫጭር ቪዲዮ · ዲዛይን',
      en: 'Short Video · Brand Graphics',
    },
    profileUrl: 'https://www.youtube.com/@fertcreatives',
  },
  {
    id: 'acc-04',
    brandName: { am: 'ዋርካ ኪችን', en: 'Warka Kitchen' },
    handle: '@warkakitchen',
    primaryPlatform: 'TikTok · Instagram',
    growthMetric: '+190%',
    growthLabel: { am: 'የደንበኛ መልዕክቶች', en: 'Booking Inquiries' },
    cadenceMetric: '4x / wk',
    cadenceLabel: { am: 'በሳምንት', en: 'Weekly Cadence' },
    formatMix: {
      am: 'ምግብ ሪልስ · ሜኑ ዲዛይን',
      en: 'Dining Reels · Menu Posters',
    },
    profileUrl: 'https://www.instagram.com/fertcreatives',
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'test-01',
    ownerName: { am: 'አቶ ዳዊት መኮንን', en: 'Dawit Mekonnen' },
    role: { am: 'መስራች', en: 'Founder' },
    businessName: { am: 'ዘመን ልዩ ቡና', en: 'Zemen Roasters' },
    outcomeBadge: {
      am: 'ሽያጭ በ2.4x አድጓል',
      en: '2.4x Orders in 90 Days',
    },
    quote: {
      am: '«ቪዲዮውንም ዲዛይኑንም የገጹንም ስራ አንድ ላይ መያዛቸው ትልቅ እፎይታ ሰጥቶናል። የምንለቀው ነገር ሁሉ ደረጃውን የጠበቀ ነው።»',
      en: '“Having video, graphics, and channel management under one roof removed all friction. Every post stays on brand.”',
    },
  },
  {
    id: 'test-02',
    ownerName: { am: 'ወ/ሮ ሳራ ኃይሉ', en: 'Sara Hailu' },
    role: { am: 'ባለቤት', en: 'Brand Owner' },
    businessName: { am: 'ሉሲ ቦታኒካልስ', en: 'Lucy Botanicals' },
    outcomeBadge: {
      am: '680K+ እይታ',
      en: '680K+ Reel Views',
    },
    quote: {
      am: '«ስራዎቹ ከወጡ በኋላ የምርታችንን ጥራት የሚገልጹና በቀጥታ የሚያዙ ደንበኞች በጣም ጨምረዋል።»',
      en: '“Our product reels and carousels lifted brand perception and doubled direct buyer inquiries.”',
    },
  },
  {
    id: 'test-03',
    ownerName: { am: 'አቶ ኤርሚያስ ታደሰ', en: 'Ermias Tadesse' },
    role: { am: 'መስራች', en: 'Co-Founder' },
    businessName: { am: 'ዋርካ ኪችን', en: 'Warka Kitchen' },
    outcomeBadge: {
      am: 'ቋሚ የደንበኛ ፍሰት',
      en: 'Consistent Weekly Traffic',
    },
    quote: {
      am: '«በሰዓቱ መድረሳቸው እና የሚሰሩት ስራ ውበት በየሳምንቱ አዳዲስ ደንበኞችን ወደ እኛ እንዲመጡ አድርጓል።»',
      en: '“Punctual delivery, sharp visuals, and steady weekly footfall from social channels.”',
    },
  },
];

export const PACKAGES_DATA: PackageTier[] = [
  {
    id: 'opal',
    name: { am: 'ኦፓል · Opal', en: 'Opal' },
    priceEtb: {
      am: '35,000 ብር / ወር',
      en: '35,000 Birr / mo',
    },
    videoCount: 4,
    items: [
      { am: '4 ቪዲዮዎች', en: '4 Videos' },
      { am: '2 ግራፊክሶች', en: '2 Graphics' },
      { am: '1 የቀረጻ ቀን', en: '1 Production Date' },
      { am: 'ሞዴል በእኛ በኩል', en: 'Model Provided by Us' },
      { am: 'TikTok / Facebook / Instagram', en: 'TikTok / Facebook / Instagram' },
    ],
  },
  {
    id: 'ruby',
    name: { am: 'ሩቢ · Ruby', en: 'Ruby' },
    priceEtb: {
      am: '55,000 ብር / ወር',
      en: '55,000 Birr / mo',
    },
    videoCount: 8,
    featured: true,
    items: [
      { am: '8 ቪዲዮዎች', en: '8 Videos' },
      { am: '4 ግራፊክሶች', en: '4 Graphics' },
      { am: '1 የቀረጻ ቀን', en: '1 Production Date' },
      { am: 'ሞዴል በእኛ በኩል', en: 'Model Provided by Us' },
      { am: 'ሙሉ የሶሻል ሚዲያ አስተዳደር', en: 'Full Social Media Management' },
      { am: '$20 የማስታወቂያ በጀት', en: '$20 Ad Spend' },
    ],
  },
  {
    id: 'diamond',
    name: { am: 'ዳይመንድ · Diamond', en: 'Diamond' },
    priceEtb: {
      am: '85,000 ብር / ወር',
      en: '85,000 Birr / mo',
    },
    videoCount: 12,
    items: [
      { am: '12 ቪዲዮዎች', en: '12 Videos' },
      { am: '8 ግራፊክሶች', en: '8 Graphics' },
      { am: '2 የቀረጻ ቀናት', en: '2 Production Dates' },
      { am: 'ሞዴል በእኛ በኩል', en: 'Model Provided by Us' },
      { am: 'ሙሉ የሶሻል ሚዲያ አስተዳደር', en: 'Full Social Media Management' },
      { am: '$40 የማስታወቂያ በጀት', en: '$40 Ad Spend' },
    ],
  },
];
