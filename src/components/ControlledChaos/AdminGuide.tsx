import React, { useState, useEffect } from "react";
import { HelpCircle, X, BarChart3, Users, Gamepad2, Tag, Settings, ChevronRight, BookOpen, ShoppingBag, AlertTriangle, Play, DollarSign, Sparkles, Calendar, Maximize2, Minimize2, ChevronDown, ChevronUp } from "lucide-react";
import { useLang } from "./LangContext";

interface AdminGuideProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

const GUIDE_DATA = {
  orders: {
    titleEn: "Orders Management", titleAr: "إدارة الطلبات",
    icon: ShoppingBag, color: "bg-blue-400",
    descEn: "Full control over all customer transactions. Process, verify, and complete orders.",
    descAr: "هنا مركز التحكم في مشتريات العملاء. يمكنك مراجعة وتأكيد أو رفض الطلبات.",
    features: [
      { nameEn: "Status Filter (All, Pending, Done)", nameAr: "فلتر الحالات (الكل، معلق، قيد التنفيذ، مكتمل)", descEn: "Filter orders to quickly find what needs your attention.", descAr: "تصفية الطلبات المعروضة للتركيز على الطلبات التي تحتاج لتدخل منك (مثل الطلبات المعلقة)." },
      { nameEn: "Search Bar", nameAr: "شريط البحث المتقدم", descEn: "Search by Player ID, user name, or order ID.", descAr: "البحث برقم طلب معين، أو اسم عميل، أو الآيدي (Player ID) الخاص باللعبة." },
      { nameEn: "Edit & Update Button", nameAr: "زر تعديل الطلب (القلم)", descEn: "Click to open the status dropdown and add a note (e.g. 'Invalid Player ID').", descAr: "اضغط على أيقونة القلم لتغيير حالة الطلب وإضافة ملاحظة تظهر للعميل (مثل: الآيدي غير صحيح)." },
      { nameEn: "View Proof Button", nameAr: "زر عرض الإثبات (العين)", descEn: "Opens the uploaded payment receipt. Essential for verifying Vodafone Cash or InstaPay transfers.", descAr: "يفتح صورة إيصال الدفع التي رفعها العميل. هام جداً للتأكد من وصول التحويل المالي." },
      { nameEn: "Delete Order Button", nameAr: "زر حذف الطلب (سلة المهملات)", descEn: "Permanently removes the order from the database.", descAr: "يحذف الطلب نهائياً من قاعدة البيانات (لا يمكن التراجع)." },
      { nameEn: "Copy ID Button", nameAr: "زر نسخ البيانات", descEn: "Quickly copy the Player ID to paste into your charging system.", descAr: "نسخ سريع لبيانات اللاعب (الآيدي) لتسريع عملية الشحن للعملاء." }
    ]
  },
  games: {
    titleEn: "Products & Packages", titleAr: "المنتجات والباقات",
    icon: Gamepad2, color: "bg-purple-400",
    descEn: "The core catalog manager. Add new games, services, or subscription cards.",
    descAr: "مدير الكتالوج الأساسي. من هنا تضيف الألعاب، باقات الشحن، الخدمات، والاشتراكات.",
    features: [
      { 
        nameEn: "Add New Game Button", nameAr: "زر إضافة منتج جديد", 
        descEn: "Opens a form to add a title, icon URL, and category.", 
        descAr: "يفتح نافذة لإضافة اسم اللعبة، رابط صورة الأيقونة، واختيار القسم المناسب.",
        steps: [
          { textEn: "Click the 'Add Game' button.", textAr: "اضغط على زر 'إضافة لعبة'." },
          { textEn: "Fill in the basic info (Name, Image).", textAr: "قم بتعبئة البيانات الأساسية (الاسم، الصورة)." },
          { textEn: "Select the correct category.", textAr: "اختر القسم المناسب للعبة لتظهر به." },
          { textEn: "Save to add it to the catalog.", textAr: "اضغط حفظ لإضافة اللعبة للكتالوج." }
        ]
      },
      { nameEn: "Section Dropdown", nameAr: "قائمة الأقسام", descEn: "Categorize the game: 'Games', 'Social Media', 'Subscriptions', or 'Special'.", descAr: "تحديد قسم المنتج: هل هو (لعبة)، (خدمة سوشيال ميديا)، (اشتراكات)، أم (قسم مميز) ليظهر في مكانه الصحيح بالرئيسية." },
      { nameEn: "Required Fields Setup", nameAr: "إعداد حقول البيانات", descEn: "Set what the user must provide. E.g., select 'Player ID' or 'Email & Password'.", descAr: "تحديد ما سيطلبه الموقع من العميل عند الشراء (مثل طلب الآيدي فقط، أو إيميل وباسورد)." },
      { nameEn: "Discount Toggle", nameAr: "زر تفعيل الخصم (الشارة)", descEn: "Adds a 'Discount' banner on the game icon to attract buyers.", descAr: "يضع شارة 'تخفيض' أو 'خصم' حمراء على أيقونة اللعبة لجذب انتباه العملاء." },
      { nameEn: "Add Package Button", nameAr: "زر إضافة باقة", descEn: "Creates a new price tier inside the game.", descAr: "إضافة خيار شراء جديد داخل اللعبة (مثال: 100 جوهرة)." },
      { nameEn: "Popular Toggle", nameAr: "زر الباقة المميزة (الأكثر طلباً)", descEn: "Highlights the package in gold to boost its sales.", descAr: "تلوين الباقة باللون الذهبي وكتابة 'الأكثر طلباً' عليها لزيادة مبيعاتها." },
      { nameEn: "Contact Us Package", nameAr: "باقة 'تواصل معنا'", descEn: "Hides the price and forces the user to message you on WhatsApp.", descAr: "إخفاء السعر واستبداله بزر يوجه العميل للتواصل معك على الواتساب للاتفاق على السعر." }
    ]
  },
  content: {
    titleEn: "Community Content", titleAr: "محتوى المجتمع",
    icon: Users, color: "bg-teal-400",
    descEn: "Moderate user posts, approve discussions, and manage the social feed.",
    descAr: "مراقبة منشورات المجتمع، الموافقة على نقاشات الأعضاء، وإدارة طلبات الوساطة.",
    features: [
      { nameEn: "Pending Posts Review", nameAr: "مراجعة المنشورات المعلقة", descEn: "Approve or Reject posts submitted by users before they appear publicly.", descAr: "الموافقة (علامة الصح) أو الرفض (علامة الخطأ) على أي منشور جديد يكتبه الأعضاء قبل ظهوره للعامة." },
      { nameEn: "Publish Admin Post", nameAr: "زر النشر الإداري", descEn: "Write a post directly as an Admin. It gets an official badge.", descAr: "كتابة ونشر موضوع جديد بصفتك (أدمن). سيحصل المنشور على شارة مميزة وموثوقة." },
      { nameEn: "Middleman Requests", nameAr: "طلبات الوساطة الآمنة", descEn: "View requests from users wanting secure trades. Use 'Mark Resolved' when done.", descAr: "مشاهدة طلبات اللاعبين الذين يريدون (وسيط) لبيع حساباتهم بأمان. استخدم زر 'تمت التسوية' عند إنهاء المعاملة." },
      { nameEn: "Message User", nameAr: "زر المراسلة المباشرة", descEn: "Open a chat directly with the post author from the dashboard.", descAr: "فتح محادثة مباشرة مع صاحب المنشور أو طالب الوساطة للتواصل معه." }
    ]
  },
  complaints: {
    titleEn: "Support Tickets", titleAr: "تذاكر الدعم والشكاوى",
    icon: AlertTriangle, color: "bg-red-400",
    descEn: "Handle customer issues, refund requests, and platform support.",
    descAr: "قسم خدمة العملاء لمعالجة المشاكل، تأخر الطلبات، والدعم الفني.",
    features: [
      { nameEn: "View Attachment", nameAr: "زر عرض المرفقات", descEn: "Click the image thumbnail to see full-size screenshots sent by the user.", descAr: "اضغط على الصورة المرفقة مع الشكوى لتكبيرها ورؤية المشكلة بوضوح." },
      { nameEn: "WhatsApp Button", nameAr: "زر تواصل واتساب", descEn: "Directly opens WhatsApp Web to chat with the complainant using their provided number.", descAr: "يفتح واتساب مباشرة لبدء محادثة مع صاحب الشكوى على رقمه المسجل." },
      { nameEn: "Resolve Button", nameAr: "زر إنهاء المشكلة", descEn: "Moves the ticket to the 'Resolved' list and closes it.", descAr: "اضغط عليه بعد حل المشكلة لنقل التذكرة لقائمة (تم الحل) وإغلاقها نهائياً." }
    ]
  },
  settings: {
    titleEn: "Global Settings", titleAr: "الإعدادات العامة",
    icon: Settings, color: "bg-gray-400",
    descEn: "Core configuration for the entire platform's behavior and appearance.",
    descAr: "الإعدادات السيادية للتحكم في مظهر المتجر، وسائل الدفع، والروابط العامة.",
    features: [
      { nameEn: "Upload Banner Image", nameAr: "رفع بنر إعلاني", descEn: "Paste an image URL to add it to the homepage slideshow.", descAr: "ضع رابط الصورة لإضافتها لشريط الإعلانات المتحرك في الصفحة الرئيسية." },
      { nameEn: "Banner Position Grid", nameAr: "شبكة تحكم أبعاد البنر", descEn: "Click the 9 dots (Top, Center, Bottom) to adjust which part of the image is visible on phones and PCs.", descAr: "استخدم النقاط التسعة لاختيار الجزء الذي سيظهر من الصورة (مثلاً: إظهار الجزء العلوي أو الأوسط) لضمان ظهور البنر بشكل ممتاز على الجوال والكمبيوتر." },
      { nameEn: "Payment Banks/Crypto", nameAr: "إعداد حسابات الدفع", descEn: "Change the text for Vodafone Cash, InstaPay, or Binance shown during checkout.", descAr: "تعديل أرقام فودافون كاش، محافظ انستاباي، وروابط بينانس التي ينقل منها العملاء الأموال." },
      { nameEn: "Social Media Links", nameAr: "روابط منصات التواصل", descEn: "Set your Facebook, Instagram, and WhatsApp links. This updates all buttons on the site.", descAr: "ضع روابط حسابات متجرك. سيتم تحديث جميع أيقونات التواصل في الموقع بالكامل." },
      { nameEn: "Announcement Bar", nameAr: "الشريط الإخباري المتحرك", descEn: "Edit the scrolling text at the top of the site.", descAr: "تغيير الجملة التي تتحرك أعلى الموقع (مثال: خصم 20% لفترة محدودة!)." },
      { nameEn: "Store Status Toggle", nameAr: "زر حالة المتجر", descEn: "Open or close the store. If closed, customers can't check out.", descAr: "إغلاق أو فتح المتجر. عند الإغلاق، لن يتمكن أي عميل من إتمام عملية شراء." }
    ]
  },
  coupons: {
    titleEn: "Discount Coupons", titleAr: "كوبونات الخصم",
    icon: Tag, color: "bg-pink-400",
    descEn: "Design and issue promotional codes to drive sales.",
    descAr: "نظام إنشاء وإدارة أكواد الخصم التسويقية لزيادة المبيعات.",
    features: [
      { 
        nameEn: "Generate Random Code", nameAr: "زر النجوم ✨ (توليد كود عشوائي)", 
        descEn: "Click to auto-generate a strong, random coupon code.", 
        descAr: "اضغط عليه ليقوم النظام بتأليف كود خصم معقد وقوي تلقائياً.",
        steps: [
          { textEn: "Click the ✨ button next to the input.", textAr: "اضغط على زر ✨ بجوار خانة كود الخصم." },
          { textEn: "The code will be generated immediately.", textAr: "سيتم توليد الكود العشوائي فوراً." },
          { textEn: "Set the discount amount and type.", textAr: "حدد قيمة الخصم ونوعه." },
          { textEn: "Click 'Create Coupon'.", textAr: "اضغط على 'إنشاء الكوبون'." }
        ]
      },
      { nameEn: "Discount Type (Fixed/%)", nameAr: "تحديد النوع (مبلغ / نسبة)", descEn: "Choose if the discount removes a specific amount (e.g. 50 EGP) or a percentage (e.g. 20%).", descAr: "تحديد ما إذا كان الخصم سيكون (نسبة مئوية) أو (خصم مبلغ ثابت من إجمالي الفاتورة)." },
      { nameEn: "Activation Toggle", nameAr: "زر التفعيل/التعطيل", descEn: "Temporarily turn off a coupon without deleting it.", descAr: "إيقاف الكوبون مؤقتاً بحيث لا يمكن استخدامه، مع إمكانية تفعيله لاحقاً." },
      { nameEn: "Delete Button", nameAr: "زر الحذف", descEn: "Remove a coupon permanently. Note: The WELCOME coupon cannot be deleted, only deactivated.", descAr: "حذف الكوبون نهائياً. ملاحظة هامة: كود (WELCOME) الترحيبي هو كود أساسي لا يمكن حذفه بل تعطيله فقط." }
    ]
  },
  stories: {
    titleEn: "Status / Stories", titleAr: "الحالات والقصص (Stories)",
    icon: Play, color: "bg-yellow-400",
    descEn: "Upload cinematic, disappearing content similar to Instagram Stories.",
    descAr: "قسم رفع الحالات والإعلانات القصيرة المشابهة لحالات انستجرام وفيسبوك.",
    features: [
      { nameEn: "Media Type Selection", nameAr: "تحديد نوع الحالة", descEn: "Choose between 'Image' or 'Video'. Videos support up to 60 seconds.", descAr: "اختيار رفع صورة أو فيديو. (الفيديو يدعم مدة تصل إلى 60 ثانية متواصلة)." },
      { nameEn: "Story Caption", nameAr: "نص الحالة", descEn: "Text that appears overlaid on the story media.", descAr: "الكلام المكتوب الذي سيظهر فوق الصورة أو الفيديو." },
      { nameEn: "Call to Action Link", nameAr: "إضافة رابط 'اسحب للأعلى'", descEn: "Add a button like 'Buy Now' that redirects the user when they click it in the story.", descAr: "وضع رابط بداخل الحالة (مثل رابط لعبة معينة)، مع اختيار اسم الزر (مثل: اطلب الآن)، ليقوم العميل بالضغط عليه." }
    ]
  },
  users: {
    titleEn: "CRM & Users", titleAr: "إدارة العملاء والمستخدمين",
    icon: Users, color: "bg-orange-400",
    descEn: "Manage your player base, check their loyalty tier, and moderate access.",
    descAr: "قاعدة بيانات جميع عملائك. للتحكم في حساباتهم ومستويات ولائهم.",
    features: [
      { nameEn: "Search Users", nameAr: "شريط بحث العملاء", descEn: "Find users by their username, ID, or phone number.", descAr: "البحث عن أي عميل بواسطة اسمه، رقم هاتفه، أو الآيدي الخاص به." },
      { nameEn: "Star Rating", nameAr: "التقييم بالنجوم (⭐️)", descEn: "Click stars to rate a user based on their purchase volume.", descAr: "اضغط على النجوم لتقييم العميل. العميل المميز يمكنك إعطاؤه 5 نجوم لتمييزه." },
      { nameEn: "Promote to Admin", nameAr: "زر الترقية لأدمن", descEn: "Give a user full access to this dashboard.", descAr: "إعطاء العميل صلاحية 'مدير'. سيتمكن من دخول هذه اللوحة والتحكم بالموقع بالكامل!" },
      { nameEn: "Ban User", nameAr: "زر الحظر (حظر الحساب)", descEn: "Instantly logs the user out and prevents them from making orders or logging in.", descAr: "طرد العميل فوراً ومنعه من تسجيل الدخول أو الشراء من الموقع نهائياً." },
      { nameEn: "Delete User", nameAr: "زر الحذف النهائي", descEn: "Wipes the user's account completely from the database.", descAr: "يمسح حساب العميل بجميع بياناته من قاعدة البيانات للأبد." }
    ]
  },
  finance: {
    titleEn: "Financial Overview", titleAr: "المالية والمصروفات",
    icon: DollarSign, color: "bg-green-400",
    descEn: "Track internal expenses versus platform income.",
    descAr: "مراقب الأرباح وتتبع التكاليف التشغيلية للمنصة.",
    features: [
      { nameEn: "Income Tracking", nameAr: "عداد الدخل التلقائي", descEn: "Automatically sums up the value of every 'Completed' order.", descAr: "يقوم بحساب إجمالي الأموال من جميع الطلبات المكتملة تلقائياً." },
      { nameEn: "Add Expense", nameAr: "زر إضافة مصروف جديد", descEn: "Log money spent outside the platform (e.g., buying wholesale gems, hosting).", descAr: "تسجيل أي أموال قمت بصرفها (مثل: شحن السيرفر، تمويل إعلانات، شراء جواهر بالجملة)." },
      { nameEn: "Profit Calculation", nameAr: "عداد صافي الربح", descEn: "Total Income minus Total Expenses. Shows your true net profit.", descAr: "يقوم بطرح مصروفاتك من أرباح الطلبات ليظهر لك (صافي الأرباح) بدقة." }
    ]
  },
  gems: {
    titleEn: "Wallet & Gems", titleAr: "شحن الجواهر والهدايا",
    icon: Sparkles, color: "bg-[var(--c-lime)]",
    descEn: "Manage the platform's digital currency (Gems) and top-up packages.",
    descAr: "قسم إدارة العملة الرقمية للموقع (الجواهر) والهدايا وباقات الشحن.",
    features: [
      { nameEn: "Generate Gift Code", nameAr: "زر إصدار كود هدايا", descEn: "Creates a code (like AL-GIFT-123) loaded with gems. Users enter it in their wallet to claim.", descAr: "توليد كود هدايا مشحون بعدد جواهر تحدده أنت، يمكنك إرساله كتعويض أو كجائزة مسابقة لعميل ليقوم بشحنه في محفظته." },
      { nameEn: "Direct Top-up Button", nameAr: "زر الشحن المباشر", descEn: "Send gems directly into a specific user's ID without a code.", descAr: "إرسال الجواهر مباشرة لمحفظة عميل معين باستخدام الآيدي الخاص به دون الحاجة لكود." },
      { nameEn: "Add Gem Package", nameAr: "زر إضافة باقة شحن", descEn: "Create the bundles users buy (e.g., 500 Gems for $5). These appear on the /buy-gems page.", descAr: "إنشاء حزم شحن المحفظة المعروضة للعملاء (مثال: باقة 500 جوهرة بسعر كذا)." },
      { nameEn: "Publish to Community", nameAr: "نشر الكود كمسابقة", descEn: "Automatically posts the gift code to the community feed for the fastest user to claim.", descAr: "ينشر كود الهدية فوراً في مجتمع الموقع كمسابقة (أول من يضغط يحصل على الجواهر)." }
    ]
  },
  monthly: {
    titleEn: "Monthly Store", titleAr: "متجر الشهر المخصص",
    icon: Calendar, color: "bg-indigo-400",
    descEn: "Configure the gamified 'Burn the Chance' exclusive monthly discount event.",
    descAr: "إدارة الفعالية الشهرية (المتجر الحصري) حيث يحصل العميل على فرصة خصم واحدة فقط.",
    features: [
      { nameEn: "Event Toggle", nameAr: "زر فتح/إغلاق الفعالية", descEn: "Globally enables or disables the Monthly Store entrance.", descAr: "يفتح أبواب المتجر الشهري للمستخدمين أو يغلقه." },
      { nameEn: "Probability Weights", nameAr: "أوزان الاحتمالات (%)", descEn: "Control exactly how rare a high discount is. E.g., make the 85% discount drop only 1% of the time.", descAr: "أهم زر! يجعلك تتحكم في نسبة ظهور الخصومات الكبيرة.. مثلاً تجعل خصم 85% شبه مستحيل وتجعل خصم 5% هو الأكثر ظهوراً." },
      { nameEn: "Select Games", nameAr: "أزرار تحديد الألعاب (+ و -)", descEn: "Add or remove games from the Monthly Store discount pool.", descAr: "اختيار المنتجات والألعاب المحددة التي يمكن للعميل تطبيق الخصم العشوائي عليها." },
      { nameEn: "Preview Store", nameAr: "زر معاينة المتجر", descEn: "Opens the Monthly Store exactly how the customer sees it.", descAr: "يفتح المتجر لتجربته ورؤية الواجهة والأنيميشن الخاص بفعالية السحب كما يراها العميل." }
    ]
  }
};

export function AdminGuide({ activeTab, setActiveTab }: AdminGuideProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [expandedFeature, setExpandedFeature] = useState<number | null>(null);
  const { lang, t } = useLang();
  const isRtl = lang === "ar";
  
  const [viewingTab, setViewingTab] = useState(activeTab);

  // Sync viewingTab with activeTab when the dashboard changes tabs
  useEffect(() => {
    if (!isOpen) {
      setViewingTab(activeTab);
      setExpandedFeature(null);
    }
  }, [activeTab, isOpen]);

  const currentData = GUIDE_DATA[viewingTab as keyof typeof GUIDE_DATA] || GUIDE_DATA.orders;
  const ActiveIcon = currentData.icon;

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 ${isRtl ? 'left-6' : 'right-6'} z-[200] w-14 h-14 bg-black text-white rounded-full flex items-center justify-center border-4 border-black shadow-[6px_6px_0px_var(--c-lime)] hover:-translate-y-1 hover:shadow-[8px_8px_0px_var(--c-lime)] transition-all animate-bounce group`}
      >
        <BookOpen className="w-6 h-6 group-hover:scale-110 transition-transform text-[var(--c-lime)]" />
      </button>

      {/* Guide Overlay Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex justify-end bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
          {/* Close Backdrop */}
          <div className="absolute inset-0" onClick={() => setIsOpen(false)} />
          
          {/* Sidebar */}
          <div className={`relative h-full bg-white border-l-8 border-black shadow-[-20px_0px_0px_rgba(0,0,0,0.1)] flex flex-col animate-in slide-in-from-right duration-300 ${isFullScreen ? 'w-full' : 'w-full max-w-md'} ${isRtl ? 'border-r-8 border-l-0 slide-in-from-left mr-auto ml-0' : 'ml-auto'}`} dir={isRtl ? 'rtl' : 'ltr'}>
            
            {/* Header */}
            <div className={`p-6 border-b-4 border-black ${currentData.color}`}>
              <button 
                onClick={() => setIsFullScreen(!isFullScreen)}
                className="absolute top-4 w-8 h-8 bg-black text-white flex items-center justify-center border-2 border-white hover:scale-110 transition-transform z-10"
                style={{ right: isRtl ? 'auto' : '3.5rem', left: isRtl ? '3.5rem' : 'auto' }}
                title={isFullScreen ? t("Exit Full Screen", "تصغير الشاشة") : t("Open Full Screen", "فتح في شاشة كاملة")}
              >
                {isFullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 w-8 h-8 bg-black text-white flex items-center justify-center border-2 border-white hover:scale-110 transition-transform z-10"
                style={{ right: isRtl ? 'auto' : '1rem', left: isRtl ? '1rem' : 'auto' }}
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-4 mt-4">
                <div className="w-14 h-14 bg-black text-white flex items-center justify-center border-4 border-white shadow-[4px_4px_0px_rgba(0,0,0,0.3)] rotate-3">
                  <ActiveIcon className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-2xl font-black uppercase tracking-tight text-black drop-shadow-sm">
                    {t("Admin Guide", "دليل الإدارة")}
                  </h2>
                  <p className="text-sm font-bold opacity-80 text-black">
                    {isRtl ? currentData.titleAr : currentData.titleEn}
                  </p>
                </div>
              </div>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 bg-[var(--c-bg)]">
              <div className="mb-8">
                <p className="text-lg font-bold leading-relaxed">
                  {isRtl ? currentData.descAr : currentData.descEn}
                </p>
              </div>

              <h3 className="text-xl font-black uppercase border-b-4 border-black pb-2 mb-4 inline-block">
                {t("Features Explained", "شرح الخصائص")}
              </h3>

              <div className="space-y-4">
                {currentData.features.map((feature: any, idx: number) => {
                  const isExpanded = expandedFeature === idx;
                  const hasSteps = feature.steps && feature.steps.length > 0;
                  
                  return (
                    <div 
                      key={idx} 
                      className={`bg-white border-4 border-black p-4 shadow-[4px_4px_0px_rgba(0,0,0,0.1)] transition-all ${hasSteps ? 'cursor-pointer hover:-translate-y-1' : ''}`}
                      onClick={() => hasSteps && setExpandedFeature(isExpanded ? null : idx)}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-md font-black uppercase text-[var(--c-orange)] flex items-center gap-2">
                          {isRtl ? feature.nameAr : feature.nameEn}
                          {hasSteps && (
                            <span className="bg-yellow-100 text-yellow-800 text-[10px] px-2 py-0.5 rounded-full animate-pulse border border-yellow-300">
                              {t("Interactive", "تفاعلي")}
                            </span>
                          )}
                        </h4>
                        {hasSteps && (
                          isExpanded ? <ChevronUp className="w-5 h-5 opacity-50" /> : <ChevronDown className="w-5 h-5 opacity-50" />
                        )}
                      </div>
                      <p className="text-sm font-bold opacity-75 leading-tight">
                        {isRtl ? feature.descAr : feature.descEn}
                      </p>

                      {/* Interactive Steps Tree */}
                      {isExpanded && hasSteps && (
                        <div className="mt-4 pt-4 border-t-2 border-black/10 space-y-3 relative">
                          <div className="absolute left-3.5 top-5 bottom-3 w-0.5 bg-black/10" style={{ right: isRtl ? '0.875rem' : 'auto', left: isRtl ? 'auto' : '0.875rem' }} />
                          {feature.steps.map((step: any, sIdx: number) => (
                            <div 
                              key={sIdx} 
                              className="relative flex items-start gap-3 animate-in fade-in slide-in-from-right-4 fill-mode-both"
                              style={{ animationDelay: `${sIdx * 150}ms` }}
                            >
                              <div className="w-7 h-7 bg-black text-[var(--c-lime)] rounded-full flex items-center justify-center text-[12px] font-black shrink-0 border-2 border-white shadow-[2px_2px_0px_rgba(0,0,0,0.3)] z-10">
                                {sIdx + 1}
                              </div>
                              <div className="pt-1">
                                <p className="text-sm font-bold">
                                  {isRtl ? step.textAr : step.textEn}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigation Directory */}
            <div className="p-6 border-t-4 border-black bg-white">
              <button 
                onClick={() => setIsExploreOpen(!isExploreOpen)}
                className="w-full flex items-center justify-between text-sm font-black uppercase opacity-70 hover:opacity-100 transition-opacity mb-3 focus:outline-none"
              >
                {t("Explore Other Sections", "استكشاف الأقسام الأخرى")}
                {isExploreOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </button>
              
              {isExploreOpen && (
                <div className="flex flex-wrap gap-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
                {Object.entries(GUIDE_DATA).map(([key, data]) => {
                  if (key === viewingTab) return null;
                  const Icon = data.icon;
                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setViewingTab(key);
                        setActiveTab(key); // Also switch the actual admin dashboard tab
                      }}
                      className="flex items-center gap-2 px-3 py-2 border-2 border-black font-bold text-xs uppercase hover:bg-black hover:text-white transition-colors"
                    >
                      <Icon className="w-3 h-3" />
                      {isRtl ? data.titleAr : data.titleEn}
                    </button>
                  );
                })}
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
}
