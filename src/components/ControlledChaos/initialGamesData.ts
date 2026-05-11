export interface GamePackage {
  id: string;
  name: string;
  nameAr?: string;
  price: string;
  image?: string;
  popular?: boolean;
  discount?: number; // percentage
  description?: string;
  descriptionAr?: string;
  isSpecial?: boolean;
  paymentMethod?: 'gems' | 'contact';
  gameSection?: string;
}

export interface GameFieldConfig {
  fields: { 
    key: string; 
    label: string; 
    placeholder: string; 
    required: boolean;
    type?: 'text' | 'select';
    options?: { label: string; value: string }[];
  }[];
  chargingInfo: string[];
  chargingMethod: string;
  deliveryTime: string;
}

export interface GameItem {
  id: string;
  name: string;
  nameAr?: string;
  cat: string;
  tags: string[];
  color: string;
  image: string;
  desc: string;
  descAr: string;
  category: string;
  packages?: GamePackage[];
  specialPackages?: GamePackage[];
  fieldConfig?: GameFieldConfig;
  discount?: number; // global percentage
  noPackagesMessage?: string;
  tutorialVideoUrl?: string;
  badge?: {
    text: string;
    color: string;
    icon?: string;
  };
  section?: "games" | "social" | "subscriptions" | "special";
  statements?: string[];
}

export const INITIAL_GAMES_DATA: GameItem[] = [
  {
    id: "pubg-mobile",
    name: "PUBG Mobile",
    cat: "MOBILE",
    tags: ["UC", "Top-Up", "Mobile"],
    color: "bg-[#ff5e00]",
    image: "https://i.pinimg.com/736x/cc/9f/70/cc9f70bb81a9589b178ccdbc86d026ef.jpg",
    desc: "Get UC, Royal Pass, and more for PUBG Mobile.",
    descAr: "احصل على الشدات وتصريح ببجي والمزيد.",
    category: "mobile",
    section: "games",
    packages: [
      { id: "pkg1", name: "60 UC", nameAr: "60 شدة", price: "25", image: "https://i.pinimg.com/736x/9f/09/be/9f09be772fb237ac3ec61a0b824dd4f3.jpg" },
      { id: "pkg2", name: "325 UC", nameAr: "325 شدة", price: "120", image: "https://i.pinimg.com/736x/9f/09/be/9f09be772fb237ac3ec61a0b824dd4f3.jpg" },
      { id: "pkg3", name: "660 UC", nameAr: "660 شدة", price: "230", popular: true, image: "https://i.pinimg.com/736x/9f/09/be/9f09be772fb237ac3ec61a0b824dd4f3.jpg" },
      { id: "pkg4", name: "1800 UC", nameAr: "1800 شدة", price: "600", image: "https://i.pinimg.com/736x/9f/09/be/9f09be772fb237ac3ec61a0b824dd4f3.jpg" },
      { id: "pkg5", name: "3850 UC", nameAr: "3850 شدة", price: "1200", image: "https://i.pinimg.com/736x/9f/09/be/9f09be772fb237ac3ec61a0b824dd4f3.jpg" },
      { id: "pkg6", name: "8100 UC", nameAr: "8100 شدة", price: "2400", image: "https://i.pinimg.com/736x/9f/09/be/9f09be772fb237ac3ec61a0b824dd4f3.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "playerId", label: "Player ID", placeholder: "أدخل Player ID الخاص بك", required: true },
        { key: "serverId", label: "Server ID (Zone ID)", placeholder: "مثال: 5XXX", required: false },
      ],
      chargingInfo: ["يتم الشحن عبر ID مباشرة بدون كلمة سر", "تأكد من صحة الـ ID قبل الإرسال", "الشحن يتم خلال دقائق من تأكيد الدفع"],
      chargingMethod: "Vodafone Cash / InstaPay / تحويل بنكي",
      deliveryTime: "5 - 15 دقيقة",
    },
    specialPackages: [
      { 
        id: "rp-prime", 
        name: "Prime Plus (Monthly)", 
        nameAr: "برايم بلس (شهري)", 
        price: "350", 
        isSpecial: true,
        description: "900 UC total (300 instantly + 20 daily), 10 UC daily login, exclusive shop discounts.",
        descriptionAr: "900 شدة إجمالاً (300 فوراً + 20 يومياً)، 10 شدات تسجيل دخول، خصومات متجر حصرية.",
        image: "https://pic.bittopup.com/apiUpload/9ac2fce8d3a6f1eca165624f8c8d2482.jpg"
      },
      { 
        id: "rp-upgrade", 
        name: "Royale Pass Upgrade", 
        nameAr: "تطوير الرويال باس", 
        price: "240", 
        isSpecial: true,
        description: "Unlock the current season Royale Pass and get elite rewards.",
        descriptionAr: "فتح الرويال باس للموسم الحالي والحصول على جوائز النخبة.",
        image: "https://i.pinimg.com/736x/e3/fd/7a/e3fd7ab4be31327c9e705728f423790e.jpg"
      }
    ],
    tutorialVideoUrl: "https://v1.pinimg.com/videos/mc/720p/28/a5/09/28a509f1b47ab7794358a0cb7339fe19.mp4",
    discount: 15,
    badge: { text: "الأكثر طلباً", color: "bg-red-600", icon: "Flame" }
  },
  {
    id: "cod-mobile",
    name: "Call of Duty Mobile",
    cat: "MOBILE",
    tags: ["CP", "Top-Up", "Mobile"],
    color: "bg-[#b084ff]",
    image: "https://i.pinimg.com/736x/26/4d/d3/264dd353d84144d032de922466b7351d.jpg",
    desc: "COD Points and Battle Pass for COD Mobile.",
    descAr: "نقاط COD وتصريح المعركة.",
    category: "mobile",
    section: "games",
    packages: [
      { id: "pkg1", name: "80 CP", nameAr: "80 نقطة", price: "30", image: "https://i.pinimg.com/736x/25/5b/42/255b42d170bcb6be7a9306d3e7534423.jpg" },
      { id: "pkg2", name: "400 CP", nameAr: "400 نقطة", price: "140", image: "https://i.pinimg.com/736x/25/5b/42/255b42d170bcb6be7a9306d3e7534423.jpg" },
      { id: "pkg3", name: "880 CP", nameAr: "880 نقطة", price: "280", popular: true, image: "https://i.pinimg.com/736x/25/5b/42/255b42d170bcb6be7a9306d3e7534423.jpg" },
      { id: "pkg4", name: "2400 CP", nameAr: "2400 نقطة", price: "750", image: "https://i.pinimg.com/736x/25/5b/42/255b42d170bcb6be7a9306d3e7534423.jpg" },
      { id: "pkg5", name: "5000 CP", nameAr: "5000 نقطة", price: "1500", image: "https://i.pinimg.com/736x/25/5b/42/255b42d170bcb6be7a9306d3e7534423.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "playerId", label: "Player UID", placeholder: "أدخل UID الخاص بك من إعدادات اللعبة", required: true },
        { key: "openId", label: "Open ID", placeholder: "أدخل Open ID (إن وجد)", required: false },
      ],
      chargingInfo: ["يمكنك إيجاد UID من داخل اللعبة > الإعدادات > Legal & Privacy", "الشحن يتم مباشرة على حسابك"],
      chargingMethod: "Vodafone Cash / InstaPay",
      deliveryTime: "5 - 30 دقيقة",
    },
    tutorialVideoUrl: "https://v1.pinterest.com/videos/mc/720p/28/a5/09/28a509f1b47ab7794358a0cb7339fe19.mp4",
    discount: 10
  },
  {
    id: "fortnite",
    name: "Fortnite",
    cat: "PC / CONSOLE",
    tags: ["V-Bucks", "Accounts", "PC"],
    color: "bg-[#ccff00]",
    image: "https://i.pinimg.com/736x/19/a7/a9/19a7a92b1c586cd62019b3e2066d8e18.jpg",
    desc: "V-Bucks, Battle Pass, and premium accounts.",
    descAr: "في بوكس، تصريح المعركة، وحسابات مميزة.",
    category: "pc",
    packages: [
      { id: "pkg1", name: "1000 V-Bucks", price: "200", image: "https://i.pinimg.com/1200x/c1/01/e9/c101e952596d47d2b14bc8666a01d44a.jpg" },
      { id: "pkg2", name: "2800 V-Bucks", price: "500", popular: true, image: "https://i.pinimg.com/1200x/c1/01/e9/c101e952596d47d2b14bc8666a01d44a.jpg" },
      { id: "pkg3", name: "5000 V-Bucks", price: "850", image: "https://i.pinimg.com/1200x/c1/01/e9/c101e952596d47d2b14bc8666a01d44a.jpg" },
      { id: "pkg4", name: "13500 V-Bucks", price: "2000", image: "https://i.pinimg.com/1200x/c1/01/e9/c101e952596d47d2b14bc8666a01d44a.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "epicEmail", label: "Epic Games Email", placeholder: "أدخل إيميل حساب Epic Games", required: true },
        { key: "epicDisplay", label: "Display Name", placeholder: "اسم العرض في Epic Games", required: true },
      ],
      chargingInfo: ["يتم الشحن عبر حساب Epic Games", "لا نحتاج كلمة السر — فقط الإيميل واسم العرض", "قد يتطلب تأكيد عبر إيميل Epic"],
      chargingMethod: "Vodafone Cash / InstaPay / تحويل بنكي",
      deliveryTime: "15 - 60 دقيقة",
    },
    tutorialVideoUrl: "https://v1.pinterest.com/videos/mc/720p/28/a5/09/28a509f1b47ab7794358a0cb7339fe19.mp4",
    section: "games"
  },
  {
    id: "mobile-legends",
    name: "Mobile Legends",
    cat: "MOBILE",
    tags: ["RP", "Skins", "Mobile"],
    color: "bg-[#ff5e00]",
    image:"https://i.pinimg.com/736x/c5/14/79/c51479a765a17b8f9a9aade1359a4a27.jpg",
    desc: "Riot Points, skins, and champion bundles.",
    descAr: "جواهر وباقات أبطال.",
    category: "mobile",
    section: "games",
    packages: [
      { id: "pkg1", name: "650 RP", price: "150", image: "https://i.pinimg.com/1200x/d0/22/50/d02250140705fc8af43e18f17c69d31e.jpg" },
      { id: "pkg2", name: "1380 RP", price: "300", popular: true, image: "https://i.pinimg.com/1200x/d0/22/50/d02250140705fc8af43e18f17c69d31e.jpg" },
      { id: "pkg3", name: "2800 RP", price: "580", image: "https://i.pinimg.com/1200x/d0/22/50/d02250140705fc8af43e18f17c69d31e.jpg" },
      { id: "pkg4", name: "5000 RP", price: "1000", image: "https://i.pinimg.com/1200x/d0/22/50/d02250140705fc8af43e18f17c69d31e.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "playerId", label: "Player ID", placeholder: "أدخل ID اللاعب من داخل اللعبة", required: true },
      ],
      chargingInfo: ["الشحن فوري عبر ID فقط", "لا نحتاج كلمة سر أو إيميل"],
      chargingMethod: "Vodafone Cash / InstaPay",
      deliveryTime: "1 - 10 دقائق",
    }
  },
  {
    id: "efootball-pes-mobile",
    name: "eFootball PES Mobile",
    cat: "MOBILE",
    tags: ["Coins", "Top-Up", "Mobile", "Football"],
    color: "bg-[#002f6c]",
    image: "https://i.pinimg.com/1200x/50/3f/7f/503f7f764983f056e8db400b1ce8353f.jpg",
    desc: "Get eFootball Coins and seasonal passes.",
    descAr: "احصل على كوينز وتذاكر اللعبة الموسمية.",
    category: "mobile",
    section: "games",
    packages: [
      { id: "pkg1", name: "100 eFootball Coins", price: "50", image: "https://i.pinimg.com/736x/0b/d8/d4/0bd8d422c8ee3a3c3610837e230d247b.jpg" },
      { id: "pkg2", name: "500 eFootball Coins", price: "240", image: "https://i.pinimg.com/736x/0b/d8/d4/0bd8d422c8ee3a3c3610837e230d247b.jpg" },
      { id: "pkg3", name: "1000 eFootball Coins", price: "450", popular: true, image: "https://i.pinimg.com/736x/0b/d8/d4/0bd8d422c8ee3a3c3610837e230d247b.jpg" },
      { id: "pkg4", name: "2100 eFootball Coins", price: "900", image: "https://i.pinimg.com/736x/0b/d8/d4/0bd8d422c8ee3a3c3610837e230d247b.jpg" },
      { id: "pkg5", name: "Value Match Pass", price: "150", image: "https://i.pinimg.com/736x/0b/d8/d4/0bd8d422c8ee3a3c3610837e230d247b.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "ownerId", label: "Owner ID", placeholder: "أدخل Owner ID الخاص بك", required: true },
        { key: "region", label: "Region", placeholder: "مثال: Europe / Middle East", required: true },
      ],
      chargingInfo: ["يتم الشحن عبر Owner ID مباشرة", "لا نحتاج لبيانات الدخول", "الشحن يتم خلال دقائق"],
      chargingMethod: "Vodafone Cash / InstaPay",
      deliveryTime: "5 - 15 دقيقة",
    }
  },
  {
    id: "genshin-impact",
    name: "Genshin Impact",
    cat: "MOBILE / PC",
    tags: ["Genesis Crystals", "Top-Up", "RPG"],
    color: "bg-[#ccff00]",
    image: "https://i.pinimg.com/736x/dc/7e/b0/dc7eb0c089b01b933288f090422a0c42.jpg",
    desc: "Genesis Crystals, Welkin Moon, and Battle Pass.",
    descAr: "جواهر التكوين وبطاقة الشهر والتصريح.",
    category: "mobile",
    section: "games",
    packages: [
      { id: "pkg1", name: "60 Genesis Crystals", price: "30", image: "https://i.pinimg.com/736x/11/5b/34/115b34a5552d6c56fc1d7d1001b20800.jpg" },
      { id: "pkg2", name: "300 Genesis Crystals", price: "150", image: "https://i.pinimg.com/736x/11/5b/34/115b34a5552d6c56fc1d7d1001b20800.jpg" },
      { id: "pkg3", name: "980 Genesis Crystals", price: "450", popular: true, image: "https://i.pinimg.com/736x/11/5b/34/115b34a5552d6c56fc1d7d1001b20800.jpg" },
      { id: "pkg4", name: "1980 Genesis Crystals", price: "900", image: "https://i.pinimg.com/736x/11/5b/34/115b34a5552d6c56fc1d7d1001b20800.jpg" },
      { id: "pkg5", name: "Welkin Moon", price: "120", image: "https://i.pinimg.com/736x/11/5b/34/115b34a5552d6c56fc1d7d1001b20800.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "playerId", label: "UID", placeholder: "أدخل UID من داخل اللعبة", required: true },
        { 
          key: "server", 
          label: "السيرفر", 
          placeholder: "اختر السيرفر", 
          required: true,
          type: 'select',
          options: [
            { label: "Asia", value: "Asia" },
            { label: "Europe", value: "Europe" },
            { label: "America", value: "America" },
            { label: "TW, HK, MO", value: "TW_HK_MO" },
          ]
        },
      ],
      chargingInfo: ["يتم الشحن عبر UID مباشرة بدون كلمة سر", "تأكد من اختيار السيرفر الصحيح", "Welkin Moon يتم تفعيله فوراً"],
      chargingMethod: "Vodafone Cash / InstaPay",
      deliveryTime: "5 - 15 دقيقة",
    },
    specialPackages: [
      { 
        id: "welkin", 
        name: "Blessing of the Welkin Moon", 
        nameAr: "بركة القمر (ويلكن موون)", 
        price: "150", 
        isSpecial: true,
        description: "300 Genesis Crystals instantly + 90 Primogems daily for 30 days.",
        descriptionAr: "300 كريستالة فوراً + 90 بريموجيم يومياً لمدة 30 يوم.",
        image: "https://i.pinimg.com/736x/8f/5e/54/8f5e54d7e2e5e8e8e8e8e8e8e8e8e8e8.jpg"
      },
      { 
        id: "gnostic-hymn", 
        name: "Gnostic Hymn (Battle Pass)", 
        nameAr: "تطوير الباتل باس (Hymn)", 
        price: "350", 
        isSpecial: true,
        description: "Unlock premium rewards for the current Battle Pass season.",
        descriptionAr: "فتح جوائز البريميوم لموسم الباتل باس الحالي.",
        image: "https://i.pinimg.com/736x/8f/5e/54/8f5e54d7e2e5e8e8e8e8e8e8e8e8e8e8.jpg"
      }
    ]
  },
  {
    id: "free-fire",
    name: "Free Fire",
    cat: "MOBILE",
    tags: ["Diamonds", "Top-Up", "Mobile"],
    color: "bg-[#ff5e00]",
    image: "https://i.pinimg.com/736x/fb/d6/f2/fbd6f2a6d69992ab81c6197b7c4ae0ee.jpg",
    desc: "Diamonds and membership cards for Free Fire.",
    descAr: "جواهر وبطاقات اشتراك لعبة فري فاير.",
    category: "mobile",
    section: "games",
    packages: [
      { id: "pkg1", name: "100 Diamonds", price: "20", image: "https://i.pinimg.com/736x/f3/7d/21/f37d2191d9bc1cd979cb742b00d5ffae.jpg" },
      { id: "pkg2", name: "310 Diamonds", price: "55", image: "https://i.pinimg.com/736x/f3/7d/21/f37d2191d9bc1cd979cb742b00d5ffae.jpg" },
      { id: "pkg3", name: "520 Diamonds", price: "100", popular: true, image: "https://i.pinimg.com/736x/f3/7d/21/f37d2191d9bc1cd979cb742b00d5ffae.jpg" },
      { id: "pkg4", name: "1060 Diamonds", price: "200", image: "https://i.pinimg.com/736x/f3/7d/21/f37d2191d9bc1cd979cb742b00d5ffae.jpg" },
      { id: "pkg5", name: "2180 Diamonds", price: "400", image: "https://i.pinimg.com/736x/f3/7d/21/f37d2191d9bc1cd979cb742b00d5ffae.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "playerId", label: "Player ID", placeholder: "أدخل ID اللاعب من داخل اللعبة", required: true },
      ],
      chargingInfo: ["الشحن فوري عبر ID فقط", "لا نحتاج كلمة سر أو إيميل"],
      chargingMethod: "Vodafone Cash / InstaPay",
      deliveryTime: "1 - 10 دقائق",
    },
    specialPackages: [
      { 
        id: "ff-monthly", 
        name: "Monthly Membership", 
        nameAr: "عضوية شهرية", 
        price: "350", 
        isSpecial: true,
        description: "6000 Diamonds Total (500 Instantly + 70 Daily + extras), lasts 30 days.",
        descriptionAr: "6000 جوهرة إجمالاً (500 فوراً + 70 يومياً + إضافات)، لمدة 30 يوم.",
        image: "https://i.pinimg.com/736x/81/03/12/81031275366815a9bce52342af229493.jpg"
      },
      { 
        id: "ff-weekly", 
        name: "Weekly Membership", 
        nameAr: "عضوية أسبوعية", 
        price: "80", 
        isSpecial: true,
        description: "450 Diamonds Total (100 Instantly + 50 Daily), lasts 7 days.",
        descriptionAr: "450 جوهرة إجمالاً (100 فوراً + 50 يومياً)، لمدة 7 أيام.",
        image: "https://i.pinimg.com/736x/fd/ed/80/fded803e7bc28704c5f853a1a3136b37.jpg"
      },
      { 
        id: "ff-weekly-lite", 
        name: "Weekly Membership Lite", 
        nameAr: "عضوية أسبوعية مخففة", 
        price: "45", 
        isSpecial: true,
        description: "Economy weekly option with balanced rewards.",
        descriptionAr: "خيار اقتصادي أسبوعي بجوائز متوازنة.",
        image: "https://i.pinimg.com/736x/59/d2/29/59d229e5ed79393ca20efb517c65ec13.jpg"
      },
      { 
        id: "ff-fire-pass", 
        name: "Fire Pass", 
        nameAr: "فاير باس", 
        price: "160", 
        isSpecial: true,
        description: "Unlock seasonal Fire Pass rewards and skins.",
        descriptionAr: "فتح جوائز وسكنات الفاير باس الموسمي.",
        image: "https://i.pinimg.com/736x/4f/4f/cb/4f4fcbea42cbe62eb9e47aef2af5a3d2.jpg"
      }
    ],
    tutorialVideoUrl: "https://v1.pinterest.com/videos/mc/720p/28/a5/09/28a509f1b47ab7794358a0cb7339fe19.mp4",
    discount: 20,
    badge: { text: "عرض الصيف", color: "bg-yellow-500", icon: "Star" }
  },
  {
    id: "valorant",
    name: "Valorant",
    cat: "PC",
    tags: ["VP", "Skins", "FPS"],
    color: "bg-[#b084ff]",
    image: "https://i.pinimg.com/736x/59/f8/86/59f886f0dcf856b2e98eb88c6f4fe661.jpg",
    desc: "Valorant Points and premium skin bundles.",
    descAr: "نقاط فالورانت وحزم الأسلحة المميزة.",
    category: "pc",
    badge: { text: "جديد", color: "bg-blue-600", icon: "Sparkles" },
    packages: [
      { id: "pkg1", name: "475 VP", price: "120", image: "https://i.pinimg.com/1200x/0b/d2/90/0bd29018298b5bb1ecc31f247e283587.jpg" },
      { id: "pkg2", name: "1000 VP", price: "240", image: "https://i.pinimg.com/1200x/0b/d2/90/0bd29018298b5bb1ecc31f247e283587.jpg" },
      { id: "pkg3", name: "2050 VP", price: "470", popular: true, image: "https://i.pinimg.com/1200x/0b/d2/90/0bd29018298b5bb1ecc31f247e283587.jpg" },
      { id: "pkg4", name: "3650 VP", price: "800", image: "https://i.pinimg.com/1200x/0b/d2/90/0bd29018298b5bb1ecc31f247e283587.jpg" },
      { id: "pkg5", name: "5350 VP", price: "1150", image: "https://i.pinimg.com/1200x/0b/d2/90/0bd29018298b5bb1ecc31f247e283587.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "riotId", label: "Riot ID", placeholder: "مثال: Player#TAG", required: true },
        { 
          key: "server", 
          label: "السيرفر", 
          placeholder: "اختر السيرفر", 
          required: true,
          type: 'select',
          options: [
            { label: "Europe (EU)", value: "EU" },
            { label: "North America (NA)", value: "NA" },
            { label: "Asia Pacific (AP)", value: "AP" },
            { label: "Brazil (BR)", value: "BR" },
            { label: "LATAM", value: "LATAM" },
          ]
        },
      ],
      chargingInfo: ["يتم الشحن عبر Riot ID", "تأكد من السيرفر الصحيح"],
      chargingMethod: "Vodafone Cash / InstaPay",
      deliveryTime: "10 - 30 دقيقة",
    },
    section: "games"
  },
  {
    id: "roblox",
    name: "Roblox",
    cat: "ALL PLATFORMS",
    tags: ["Robux", "Top-Up", "Kids"],
    color: "bg-[#ccff00]",
    image: "https://i.pinimg.com/736x/3f/d9/4f/3fd94f4396a61a3b603a085e17bd2262.jpg",
    desc: "Robux and Premium subscriptions.",
    descAr: "روبوكس واشتراكات لعب مميزة.",
    category: "mobile",
    section: "games",
    packages: [
      { id: "pkg1", name: "400 Robux", price: "120", image: "https://i.pinimg.com/736x/ff/0d/d4/ff0dd41f3a2b13c7f098be411259a264.jpg" },
      { id: "pkg2", name: "800 Robux", price: "230", popular: true, image: "https://i.pinimg.com/736x/ff/0d/d4/ff0dd41f3a2b13c7f098be411259a264.jpg" },
      { id: "pkg3", name: "1700 Robux", price: "460", image: "https://i.pinimg.com/736x/ff/0d/d4/ff0dd41f3a2b13c7f098be411259a264.jpg" },
      { id: "pkg4", name: "4500 Robux", price: "1100", image: "https://i.pinimg.com/736x/ff/0d/d4/ff0dd41f3a2b13c7f098be411259a264.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "username", label: "Roblox Username", placeholder: "أدخل اسم المستخدم في Roblox", required: true },
      ],
      chargingInfo: ["يتم إرسال Robux عبر Game Pass أو Group Funds", "سيتم التواصل معك لتأكيد الطريقة"],
      chargingMethod: "Vodafone Cash / InstaPay",
      deliveryTime: "15 - 60 دقيقة",
    }
  },
  {
    id: "clash-of-clans",
    name: "Clash of Clans",
    cat: "MOBILE",
    tags: ["Gems", "Top-Up", "Strategy"],
    color: "bg-[#ff5e00]",
    image: "https://i.pinimg.com/736x/86/53/4c/86534c26009d0f7f8fd25fa195baa00c.jpg",
    desc: "Gems and Gold Pass for Clash of Clans.",
    descAr: "جواهر وبطاقة السيزون الذهبية للعبة كلاش.",
    category: "mobile",
    section: "games",
    packages: [
      { id: "pkg1", name: "80 Gems", price: "25", image: "https://i.pinimg.com/736x/f1/0a/d8/f10ad873ddc910a301dc46d835d8d762.jpg" },
      { id: "pkg2", name: "500 Gems", price: "120", image: "https://i.pinimg.com/736x/f1/0a/d8/f10ad873ddc910a301dc46d835d8d762.jpg" },
      { id: "pkg3", name: "1200 Gems", price: "250", popular: true, image: "https://i.pinimg.com/736x/f1/0a/d8/f10ad873ddc910a301dc46d835d8d762.jpg" },
      { id: "pkg4", name: "2500 Gems", price: "500", image: "https://i.pinimg.com/736x/f1/0a/d8/f10ad873ddc910a301dc46d835d8d762.jpg" },
      { id: "pkg5", name: "Gold Pass", price: "130", image: "https://i.pinimg.com/736x/f1/0a/d8/f10ad873ddc910a301dc46d835d8d762.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "playerTag", label: "Player Tag", placeholder: "مثال: #XXXXXXXX", required: true },
      ],
      chargingInfo: ["يتم الشحن عبر Player Tag", "Gold Pass يتم تفعيله مباشرة"],
      chargingMethod: "Vodafone Cash / InstaPay",
      deliveryTime: "5 - 20 دقيقة",
    }
  },
  {
    id: "fifa-ea-fc",
    name: "FIFA / EA FC",
    cat: "PC / CONSOLE",
    tags: ["FIFA Points", "Coins", "Sports"],
    color: "bg-[#b084ff]",
    image: "https://i.pinimg.com/736x/9e/e8/4a/9ee84ac645044402290fdb4945de89bd.jpg",
    desc: "FIFA Points and coin packages.",
    descAr: "نقاط فيفا وحزم الكوينز المتنوعة.",
    category: "pc",
    packages: [
      { id: "pkg1", name: "500 coins", price: "130", image: "https://i.pinimg.com/1200x/e0/ea/a4/e0eaa49dc67ec8bbbd6924801d1d0c95.jpg" },
      { id: "pkg2", name: "1050 coins", price: "260", image: "https://i.pinimg.com/1200x/e0/ea/a4/e0eaa49dc67ec8bbbd6924801d1d0c95.jpg" },
      { id: "pkg3", name: "2200 coins", price: "520", popular: true, image: "https://i.pinimg.com/1200x/e0/ea/a4/e0eaa49dc67ec8bbbd6924801d1d0c95.jpg" },
      { id: "pkg4", name: "4600 coins", price: "1050", image: "https://i.pinimg.com/1200x/e0/ea/a4/e0eaa49dc67ec8bbbd6924801d1d0c95.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "platform", label: "المنصة", placeholder: "PS / Xbox / PC", required: true },
        { key: "eaEmail", label: "EA Email", placeholder: "أدخل إيميل حساب EA", required: true },
      ],
      chargingInfo: ["يتم الشحن عبر حساب EA مباشرة", "تأكد من ربط المنصة الصحيحة بحسابك"],
      chargingMethod: "Vodafone Cash / InstaPay / تحويل بنكي",
      deliveryTime: "30 - 60 دقيقة",
    },
    section: "games"
  },
  {
    id: "minecraft",
    name: "Minecraft",
    cat: "ALL PLATFORMS",
    tags: ["Minecoins", "Accounts", "Sandbox"],
    color: "bg-[#ccff00]",
    image: "https://i.pinimg.com/736x/e5/7a/1a/e57a1adbbb8396006c9f84bd7ffa6b01.jpg",
    desc: "Minecoins, Realms, and premium accounts.",
    descAr: "ماين كوينز وحسابات ماينكرافت.",
    category: "pc",
    packages: [
      { id: "pkg1", name: "320 Minecoins", price: "50", image: "https://i.pinimg.com/736x/6c/86/b5/6c86b598fe8ed62abc9b9816c5a25108.jpg" },
      { id: "pkg2", name: "1020 Minecoins", price: "150", popular: true, image: "https://i.pinimg.com/736x/6c/86/b5/6c86b598fe8ed62abc9b9816c5a25108.jpg" },
      { id: "pkg3", name: "1720 Minecoins", price: "240", image: "https://i.pinimg.com/736x/6c/86/b5/6c86b598fe8ed62abc9b9816c5a25108.jpg" },
      { id: "pkg4", name: "Premium Account", price: "350", image: "https://i.pinimg.com/736x/6c/86/b5/6c86b598fe8ed62abc9b9816c5a25108.jpg" },
    ],
    fieldConfig: {
      fields: [
        { key: "username", label: "Minecraft Username", placeholder: "أدخل اسم المستخدم", required: true },
        { key: "edition", label: "النسخة", placeholder: "Java / Bedrock", required: true },
      ],
      chargingInfo: ["يتم إرسال الكود عبر واتساب", "تأكد من اختيار النسخة الصحيحة"],
      chargingMethod: "Vodafone Cash / InstaPay",
      deliveryTime: "10 - 30 دقيقة",
    },
    section: "games"
  },
  {
    id: "test-arabic-game",
    name: "لعبة تجريبية جديدة",
    cat: "MOBILE",
    tags: ["Test", "Arabic"],
    color: "bg-green-500",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&q=80",
    desc: "Test game to verify Arabic slugs.",
    descAr: "لعبة تجريبية للتأكد من عمل الروابط العربية.",
    category: "mobile",
    section: "games",
    discount: 0
  },
  {
    id: "netflix-sub",
    name: "Netflix",
    cat: "SUBSCRIPTIONS",
    tags: ["Streaming", "4K", "Netflix"],
    color: "bg-red-600",
    image: "https://i.pinimg.com/736x/ea/60/e2/ea60e224dd6d009926b751998e011154.jpg",
    desc: "Netflix Premium Account - 4K UHD + HDR.",
    descAr: "اشتراك نيتفليكس بريميوم - جودة 4K UHD.",
    category: "cards",
    section: "subscriptions",
    packages: [
      { id: "net1", name: "1 Month (Shared)", nameAr: "شهر (شاشة مشتركة)", price: "120" },
      { id: "net2", name: "1 Month (Private)", nameAr: "شهر (حساب كامل)", price: "450" },
    ],
    fieldConfig: {
      fields: [{ key: "email", label: "Email", placeholder: "Email for delivery", required: true }],
      chargingInfo: ["يتم إرسال بيانات الحساب عبر الواتساب", "ضمان كامل لفترة الاشتراك"],
      chargingMethod: "Instant Delivery",
      deliveryTime: "5 - 30 دقيقة"
    }
  },
  {
    id: "tiktok-followers",
    name: "TikTok ",
    cat: "SOCIAL SERVICES",
    tags: ["TikTok", "Followers", "Social"],
    color: "bg-[#b084ff]",
    image: "https://i.pinimg.com/1200x/d4/38/0a/d4380ac8949236f9e3bcc9ccd8039684.jpg",
    desc: "High quality TikTok followers with refill guarantee.",
    descAr: "متابعين تيك توك بجودة عالية مع ضمان التعويض.",
    category: "mobile",
    section: "social",
    packages: [
      { id: "tk1", name: "1000 Followers", nameAr: "1000 متابع", price: "50" },
      { id: "tk2", name: "5000 Followers", nameAr: "5000 متابع", price: "200" },
    ],
    fieldConfig: {
      fields: [{ key: "username", label: "Username/Link", placeholder: "@username or profile link", required: true }],
      chargingInfo: ["تأكد أن الحساب عام (Public) وليس خاصاً", "البدء فوري بعد التأكيد"],
      chargingMethod: "Direct Boost",
      deliveryTime: "1 - 24 ساعة"
    }
  },
  {
    id: "special-design",
    name: "Custom Logo Design",
    cat: "SPECIAL SERVICES",
    tags: ["Design", "Branding", "Special"],
    color: "bg-[#ccff00]",
    image:"https://i.pinimg.com/736x/28/36/ed/2836ed60aa938a17992f5212f9a0c416.jpg",
    desc: "Professional custom logo design for your brand.",
    descAr: "تصميم شعار احترافي خاص لعلامتك التجارية.",
    category: "pc",
    section: "special",
    packages: [
      { id: "des1", name: "Basic Logo", nameAr: "شعار بسيط", price: "500" },
      { id: "des2", name: "Premium Branding", nameAr: "هوية كاملة", price: "2500" },
    ],
    fieldConfig: {
      fields: [{ key: "details", label: "Project Details", placeholder: "Describe your vision", required: true }],
      chargingInfo: ["سيتم التواصل معك عبر الواتساب لمناقشة التفاصيل", "عدد تعديلات محدود حسب الباقة"],
      chargingMethod: "Custom Service",
      deliveryTime: "2 - 5 أيام"
    }
  },
];
