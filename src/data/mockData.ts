export interface ChatHistoryItem {
  id: string;
  title: string;
  agentAvatar: string;
  agentId: string;
  isActive: boolean;
}

export interface Agent {
  id: string;
  name: string;
  iconType: 'word' | 'excel' | 'powerpoint' | 'powerbi' | 'access' | 'outlook' | 'onenote' | 'teams';
  description: string;
  extendedDescription: string;
  category: string;
  keyFeatures: string[];
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'agent';
  content: string;
  timestamp: Date;
  liked?: boolean;
  disliked?: boolean;
}

export interface ChatConversation {
  agentId: string;
  messages: ChatMessage[];
}

export const AGENTS_MOCK: Agent[] = [
  {
    id: '1',
    name: 'دستیار هوشمند ورد',
    iconType: 'word',
    description: 'متخصص در ایجاد و ویرایش اسناد، فرمت‌بندی و قالب‌های Word',
    extendedDescription: 'این دستیار هوشمند در زمینه Microsoft Word آماده کمک به شماست. از ایجاد اسناد حرفه‌ای، فرمت‌بندی پیشرفته، کار با جداول و تصاویر، ایجاد فهرست مطالب خودکار، تا ادغام نامه‌ها و ماکروها، همه را به راحتی انجام می‌دهد.',
    category: 'نرم‌افزارهای آفیس',
    keyFeatures: [
      'ایجاد و فرمت‌بندی اسناد حرفه‌ای',
      'کار با جداول، تصاویر و نمودارها',
      'ایجاد قالب‌ها و استایل‌های سفارشی'
    ],
  },
  {
    id: '2',
    name: 'دستیار هوشمند اکسل',
    iconType: 'excel',
    description: 'متخصص در فرمول‌ها، توابع، نمودارها و تحلیل داده‌ها',
    extendedDescription: 'دستیار هوشمند اکسل به شما در کار با صفحات گسترده، نوشتن فرمول‌های پیچیده، استفاده از توابع پیشرفته مانند VLOOKUP و Pivot Table، ایجاد نمودارهای حرفه‌ای و تحلیل داده‌ها کمک می‌کند.',
    category: 'نرم‌افزارهای آفیس',
    keyFeatures: [
      'فرمول‌نویسی و توابع پیشرفته',
      'ایجاد Pivot Table و نمودارها',
      'تحلیل و مصورسازی داده‌ها'
    ],
  },
  {
    id: '3',
    name: 'دستیار هوشمند پاورپوینت',
    iconType: 'powerpoint',
    description: 'متخصص در طراحی ارائه‌های حرفه‌ای و جذاب',
    extendedDescription: 'این دستیار در ایجاد ارائه‌های تاثیرگذار، طراحی اسلایدهای زیبا، افزودن انیمیشن‌ها و ترنزیشن‌ها، کار با تم‌ها و قالب‌ها، و نکات ارائه حرفه‌ای به شما کمک می‌کند.',
    category: 'نرم‌افزارهای آفیس',
    keyFeatures: [
      'طراحی اسلایدهای حرفه‌ای',
      'انیمیشن‌ها و ترنزیشن‌های جذاب',
      'نکات ارائه موثر و تاثیرگذار'
    ],
  },
  {
    id: '4',
    name: 'دستیار هوشمند پاور بی‌آی',
    iconType: 'powerbi',
    description: 'متخصص در هوش تجاری، داشبوردها و گزارش‌گیری',
    extendedDescription: 'دستیار Power BI به شما در ایجاد داشبوردهای تعاملی، اتصال به منابع داده مختلف، نوشتن DAX، طراحی گزارش‌های حرفه‌ای و به اشتراک‌گذاری بینش‌های تجاری کمک می‌کند.',
    category: 'هوش تجاری',
    keyFeatures: [
      'ایجاد داشبوردهای تعاملی',
      'اتصال به منابع داده متنوع',
      'نوشتن فرمول‌های DAX'
    ],
  },
  {
    id: '5',
    name: 'دستیار هوشمند اکسس',
    iconType: 'access',
    description: 'متخصص در طراحی پایگاه داده و کوئری‌نویسی',
    extendedDescription: 'این دستیار در ایجاد و مدیریت پایگاه‌های داده Access، طراحی جداول و روابط، نوشتن کوئری‌ها، ایجاد فرم‌ها و گزارش‌ها، و بهینه‌سازی دیتابیس به شما کمک می‌کند.',
    category: 'نرم‌افزارهای آفیس',
    keyFeatures: [
      'طراحی جداول و روابط',
      'کوئری‌نویسی و SQL',
      'ایجاد فرم‌ها و گزارش‌ها'
    ],
  },
  {
    id: '6',
    name: 'دستیار هوشمند آوتلوک',
    iconType: 'outlook',
    description: 'متخصص در مدیریت ایمیل، تقویم و وظایف',
    extendedDescription: 'دستیار Outlook در مدیریت حرفه‌ای ایمیل‌ها، زمان‌بندی جلسات، مدیریت تقویم، ایجاد قوانین خودکار، و بهره‌وری در ارتباطات سازمانی به شما کمک می‌کند.',
    category: 'نرم‌افزارهای آفیس',
    keyFeatures: [
      'مدیریت حرفه‌ای ایمیل',
      'زمان‌بندی جلسات و تقویم',
      'ایجاد قوانین و اتوماسیون'
    ],
  },
  {
    id: '7',
    name: 'دستیار هوشمند وان‌نوت',
    iconType: 'onenote',
    description: 'متخصص در یادداشت‌برداری، سازماندهی و اشتراک‌گذاری',
    extendedDescription: 'دستیار OneNote به شما در ایجاد دفترچه‌های یادداشت دیجیتال، سازماندهی اطلاعات، برچسب‌گذاری و جستجوی سریع، همگام‌سازی بین دستگاه‌ها و اشتراک‌گذاری با تیم کمک می‌کند.',
    category: 'نرم‌افزارهای آفیس',
    keyFeatures: [
      'ایجاد و سازماندهی یادداشت‌ها',
      'برچسب‌گذاری و جستجوی پیشرفته',
      'همگام‌سازی و اشتراک‌گذاری'
    ],
  },
  {
    id: '8',
    name: 'دستیار هوشمند تیمز',
    iconType: 'teams',
    description: 'متخصص در ارتباطات تیمی، جلسات آنلاین و همکاری',
    extendedDescription: 'دستیار Teams در برگزاری جلسات ویدیویی، چت‌های گروهی، اشتراک‌گذاری فایل، ایجاد کانال‌های تیمی و یکپارچه‌سازی با سایر ابزارهای Microsoft 365 به شما کمک می‌کند.',
    category: 'ارتباطات و همکاری',
    keyFeatures: [
      'برگزاری جلسات ویدیویی',
      'چت و پیام‌رسانی تیمی',
      'اشتراک‌گذاری و همکاری روی فایل‌ها'
    ],
  },
];

export const CHAT_HISTORY_MOCK: ChatHistoryItem[] = [
  {
    id: '1',
    title: 'ایجاد فهرست مطالب خودکار',
    agentAvatar: 'word',
    agentId: '1',
    isActive: false,
  },
  {
    id: '2',
    title: 'فرمول VLOOKUP برای جستجوی داده',
    agentAvatar: 'excel',
    agentId: '2',
    isActive: false,
  },
  {
    id: '3',
    title: 'انیمیشن ورودی برای اسلایدها',
    agentAvatar: 'powerpoint',
    agentId: '3',
    isActive: false,
  },
  {
    id: '4',
    title: 'ایجاد داشبورد فروش ماهانه',
    agentAvatar: 'powerbi',
    agentId: '4',
    isActive: false,
  },
  {
    id: '5',
    title: 'طراحی جدول کارکنان',
    agentAvatar: 'access',
    agentId: '5',
    isActive: false,
  },
  {
    id: '6',
    title: 'تنظیم قوانین ایمیل خودکار',
    agentAvatar: 'outlook',
    agentId: '6',
    isActive: false,
  },
  {
    id: '7',
    title: 'ادغام نامه‌ها با لیست مخاطبین',
    agentAvatar: 'word',
    agentId: '1',
    isActive: false,
  },
  {
    id: '8',
    title: 'نمودار Pivot برای گزارش فروش',
    agentAvatar: 'excel',
    agentId: '2',
    isActive: true,
  },
];

export const MOCK_CHAT_CONVERSATIONS: ChatConversation[] = [];
