import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { 
  ArrowRight, CheckCircle, Heart, Zap, ShieldCheck, Diamond, Star, X, 
  Gamepad2, Users, Wallet, Trophy, Cpu, Activity, Terminal, Crosshair, 
  Layers, Lock, Unlock, RefreshCw, Radio, Binary, Info, BookOpen, 
  ShoppingBag, Shield, LayoutDashboard, History, Crown
} from "lucide-react";
import { useLang } from "./LangContext";
import { GemIcon } from "./GemIcon";
import { useNotifications } from "./NotificationContext";

function SwordAnimation({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const swordRef = useRef<HTMLDivElement>(null);
  const rockRef = useRef<HTMLDivElement>(null);
  const particleContainerRef = useRef<HTMLDivElement>(null);
  const { t } = useLang();

  const createSparks = (intensity: number, color: string = "#ccff00") => {
    if (!particleContainerRef.current) return;
    const count = Math.min(30, 8 * intensity); // Limit particles for performance
    for (let i = 0; i < count; i++) {
      const spark = document.createElement('div');
      spark.className = `absolute w-1 h-1 md:w-2 md:h-2 rounded-full z-[40] will-change-transform`;
      spark.style.backgroundColor = color;
      particleContainerRef.current.appendChild(spark);
      
      gsap.set(spark, { x: 0, y: 0 });
      gsap.to(spark, {
        x: gsap.utils.random(-250, 250),
        y: gsap.utils.random(-250, 250),
        opacity: 0,
        scale: 0,
        duration: gsap.utils.random(0.5, 1),
        ease: "power2.out",
        onComplete: () => spark.remove()
      });
    }
  };

  useEffect(() => {
    const tl = gsap.timeline({
      delay: 0.3,
      onComplete: () => {
        document.body.style.overflow = "auto";
        onComplete();
      }
    });

    // Step 1: Smooth Pull & Tension
    tl.to(swordRef.current, {
      y: -40,
      duration: 1.2,
      ease: "power2.inOut",
      onStart: () => createSparks(0.5)
    });

    tl.to([swordRef.current, rockRef.current], {
      x: "random(-1, 1)",
      y: "random(-0.5, 0.5)",
      duration: 0.06,
      repeat: 4,
      yoyo: true,
      ease: "sine.inOut"
    }, "-=0.2");

    // Step 2: Smooth Explosive Pull
    tl.to(swordRef.current, {
      y: -120,
      duration: 0.8,
      ease: "power3.inOut",
      onStart: () => createSparks(1.5)
    }, "+=0.1");

    tl.to(containerRef.current, {
      x: "random(-2, 2)",
      y: "random(-1, 1)",
      duration: 0.05,
      repeat: 6,
      yoyo: true,
      ease: "sine.inOut"
    }, "-=0.6");

    tl.to(rockRef.current, {
      y: 150,
      opacity: 0,
      scale: 0.8,
      rotate: 5,
      duration: 0.8,
      ease: "power2.inOut",
      onStart: () => createSparks(3, "#ccc") 
    }, "-=0.6");

    tl.to(swordRef.current, {
      y: -800,
      scale: 1.2,
      filter: "brightness(1.5)",
      duration: 1.2,
      ease: "power3.inOut",
      onStart: () => createSparks(5, "#ccff00")
    }, "-=0.8");

    // Final Fade
    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: "power2.inOut"
    }, "-=0.6");

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-[10000] bg-[#fcfaf2] flex flex-col items-center justify-center overflow-hidden touch-none"
    >
      <style>{`
        .grid-bg {
          background-size: 40px 40px;
          background-image: linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px);
        }
        @keyframes drift {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }
        .animate-drift { animation: drift 4s ease-in-out infinite; }
        .will-change-transform { will-change: transform; }
      `}</style>
      
      {/* Grid Background */}
      <div className="absolute inset-0 grid-bg"></div>

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
         <div className="absolute top-20 right-[20%] text-4xl font-black">× × ×</div>
         <div className="absolute top-[40%] left-[10%] w-12 h-24 border-y-4 border-black flex flex-col justify-between">
            <div className="h-2 bg-orange-500 w-full"></div>
            <div className="h-2 bg-orange-500 w-full"></div>
            <div className="h-2 bg-orange-500 w-full"></div>
         </div>
      </div>

      {/* AL LORD Box (Top Left) */}
      <div className="absolute top-10 left-10 z-50 animate-drift">
         <div className="relative">
            <div className="absolute -top-6 left-0 bg-[#ff4d00] p-2 border-2 border-black shadow-[4px_4px_0px_#000]">
               <Crown className="w-6 h-6 text-black" />
            </div>
            <div className="bg-black text-[#ccff00] px-8 py-4 border-4 border-black shadow-[8px_8px_0px_#8a2be2]">
               <h2 className="text-4xl font-black italic tracking-tighter">AL LORD</h2>
            </div>
         </div>
      </div>

      {/* ESTAED (Ready) Box (Middle Right) */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 z-50 animate-drift" style={{ animationDelay: '1s' }}>
         <div className="relative">
            <div className="bg-black absolute -inset-2 rotate-2"></div>
            <div className="bg-[#ff4d00] text-black px-12 py-6 border-4 border-black shadow-[8px_8px_0px_#000] relative">
               <span className="text-4xl font-black uppercase tracking-tighter">
                  {t("READY", "استعد")}
               </span>
            </div>
         </div>
      </div>

      {/* GAME ON Box (Bottom Left) */}
      <div className="absolute bottom-10 left-10 z-50 animate-drift" style={{ animationDelay: '0.5s' }}>
         <div className="bg-[#8a2be2] text-white px-6 py-3 border-4 border-black shadow-[6px_6px_0px_#000] flex items-center gap-3">
            <span className="text-xl font-black uppercase italic">GAME ON</span>
            <Gamepad2 className="w-6 h-6" />
         </div>
      </div>

      {/* Main Stage */}
      <div className="relative flex flex-col items-center justify-center scale-[0.45] md:scale-75 lg:scale-90 pt-32 will-change-transform">
         {/* Particle Container */}
         <div ref={particleContainerRef} className="absolute inset-0 pointer-events-none z-30"></div>

         {/* Rock Assembly */}
         <div ref={rockRef} className="relative z-20 mt-10 will-change-transform">
            <svg viewBox="0 0 500 300" className="w-[400px] h-[240px] filter drop-shadow-[20px_20px_0px_rgba(0,0,0,0.2)]">
               <path 
                  d="M100 280 L50 200 L80 100 L200 40 L350 60 L450 150 L420 280 Z" 
                  fill="#1a1a1a" 
                  stroke="black" 
                  strokeWidth="8" 
               />
               <path d="M80 100 L150 150 L100 280" stroke="white" strokeWidth="2" opacity="0.1" fill="none" />
               <path d="M200 40 L250 120 L350 60" stroke="white" strokeWidth="2" opacity="0.1" fill="none" />
               <ellipse cx="250" cy="285" rx="200" ry="15" fill="black" opacity="0.2" />
            </svg>
         </div>

         {/* Sword Assembly */}
         <div 
            ref={swordRef} 
            className="absolute bottom-[40px] z-10 flex flex-col items-center pointer-events-none will-change-transform"
         >
            {/* Pommel */}
            <div className="w-12 h-12 bg-black border-4 border-black rotate-45 flex items-center justify-center shadow-[4px_4px_0px_#ccff00]">
               <div className="w-4 h-4 bg-[#ccff00] rotate-45"></div>
            </div>

            {/* Handle */}
            <div className="w-6 h-24 bg-[#1a1a1a] border-x-4 border-black relative">
               <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_10px,rgba(255,255,255,0.05)_10px,rgba(255,255,255,0.05)_12px)]"></div>
            </div>

            {/* Guard */}
            <div className="w-40 h-8 bg-black border-4 border-black flex justify-between px-2 relative">
               <div className="w-6 h-full bg-[#ccff00] border-x-2 border-black"></div>
               <div className="w-10 h-10 bg-black absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-[#ccff00] rotate-45 flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#ccff00] animate-pulse"></div>
               </div>
               <div className="w-6 h-full bg-[#ccff00] border-x-2 border-black"></div>
            </div>

            {/* Blade */}
            <div className="w-20 h-[380px] relative">
               {/* SVG Blade Outline with Pointed Tip */}
               <svg viewBox="0 0 80 380" className="w-full h-full absolute inset-0 drop-shadow-[0_0_10px_rgba(0,0,0,0.2)]">
                  <polygon points="4,0 76,0 76,330 40,376 4,330" fill="#1a1a1a" stroke="black" strokeWidth="8" strokeLinejoin="miter" />
               </svg>
               {/* Center Glow Line */}
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-[350px] bg-[#ccff00] shadow-[0_0_20px_#ccff00]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), 50% 100%, 0 calc(100% - 20px))' }}></div>
               
               {/* Blade Inner Decorations */}
               <div className="absolute top-20 left-1/2 -translate-x-1/2 w-10 flex flex-col gap-10 opacity-20" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}>
                  {[...Array(4)].map((_, i) => (
                     <div key={i} className="w-full h-10 border-2 border-[#ccff00] rotate-45"></div>
                  ))}
               </div>
               <div className="absolute inset-y-0 left-2 w-2 bg-white/5 h-[320px]"></div>
            </div>
         </div>
      </div>
    </div>
  );
}

export function OnboardingTutorial() {
  const { t, lang } = useLang();
  const [isVisible, setIsVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [interactionCompleted, setInteractionCompleted] = useState(false);
  const [hudActive, setHudActive] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [showSwordAnimation, setShowSwordAnimation] = useState(false);
  const { addNotification } = useNotifications();
  
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const isRtl = lang === 'ar';

  const steps = [
    {
      id: "ECOSYSTEM",
      icon: <Zap className="w-8 h-8" />,
      title: t("Direct Game Charging", "شحن ألعاب مباشر"),
      desc: t("We provide the fastest and most reliable game charging services for elite gamers. Your assets are delivered instantly to your game account.", "نقدم أسرع وأكثر خدمات شحن الألعاب موثوقية للاعبين المحترفين. يتم تسليم رصيدك فوراً إلى حسابك في اللعبة."),
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
      points: [
        t("Direct ID charging system", "نظام شحن مباشر عبر المعرف (ID)"),
        t("Support for all major global titles", "دعم جميع الألعاب العالمية الكبرى"),
        t("Zero wait time for delivery", "وقت انتظار صفر للتسليم")
      ]
    },
    {
      id: "GEMS",
      icon: <GemIcon size={32} />,
      title: t("The Gem Currency", "عملة الجواهر"),
      desc: t("Gems are the heart of our platform. One balance to charge any game you want. Simple, secure, and always synchronized.", "الجواهر هي قلب منصتنا. رصيد واحد لشحن أي لعبة تريدها. بسيطة، آمنة، ودائماً متزامنة."),
      image: "https://i.pinimg.com/736x/fa/79/0d/fa790deb7789e9bf7236d5777cc90618.jpg",
      points: [
        t("Universal charging balance", "رصيد شحن موحد لكل الألعاب"),
        t("Instant wallet updates", "تحديثات فورية للمحفظة"),
        t("Special discounts for gem users", "خصومات خاصة لمستخدمي الجواهر")
      ]
    },
    {
      id: "COMMUNITY",
      icon: <Users className="w-8 h-8" />,
      title: t("Gamers Collective", "تجمع اللاعبين"),
      desc: t("Join an elite network of high-performance gamers. Share strategies, get updates, and become part of the Al Lord community.", "انضم إلى شبكة نخبوية من اللاعبين المحترفين. شارك الاستراتيجيات، احصل على التحديثات، وكن جزءاً من مجتمع ال لورد."),
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800",
      points: [
        t("Exclusive gamer events", "فعاليات حصرية للاعبين"),
        t("Early access to new offers", "وصول مبكر للعروض الجديدة"),
        t("24/7 dedicated support team", "فريق دعم مخصص على مدار الساعة")
      ]
    },
    {
      id: "SECURITY",
      icon: <ShieldCheck className="w-8 h-8" />,
      title: t("Maximum Security", "أمان فائق"),
      desc: t("Your transactions are protected by military-grade encryption. We ensure every recharge is safe and your data is never shared.", "معاملاتك محمية بتشفير من الدرجة العسكرية. نضمن أن كل عملية شحن آمنة وبياناتك لا يتم مشاركتها أبداً."),
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
      points: [
        t("End-to-end encryption", "تشفير من الطرف إلى الطرف"),
        t("Secure payment gateways", "بوابات دفع آمنة"),
        t("Privacy first policy", "سياسة الخصوصية أولاً")
      ]
    }
  ];

  const startTutorial = () => {
    setIsVisible(true);
    setCurrentStep(0);
    setShowSwordAnimation(false);
    setHudActive(true);
    document.body.style.overflow = "hidden";
    addLog("SYSTEM_GUIDE: RE-INITIALIZING...");
  };

  useEffect(() => {
    // Advanced Mobile Detection
    const checkIsMobile = () => {
      if (typeof window === 'undefined') return false;
      const ua = navigator.userAgent || navigator.vendor || (window as any).opera;
      // Comprehensive regex for mobile devices
      if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(ua)) return true;
      // Fallback screen width check for generic mobile
      if (window.innerWidth <= 800) return true;
      // Touch check for tablets
      if (('ontouchstart' in window) || (navigator.maxTouchPoints > 0)) {
        if (window.innerWidth <= 1024) return true;
      }
      return false;
    };

    const isMobile = checkIsMobile();
    const hasSeen = localStorage.getItem("al-lord-onboarding-completed");

    // Fast-path bypass for mobile devices without showing anything
    if (isMobile) {
      if (!hasSeen) {
        localStorage.setItem("al-lord-onboarding-completed", "true");
      }
      // Still allow triggering manually if needed
      window.addEventListener('al-lord-start-onboarding', startTutorial);
      return () => window.removeEventListener('al-lord-start-onboarding', startTutorial);
    }

    if (!hasSeen) {
      setIsVisible(true);
      document.body.style.overflow = "hidden";
      setTimeout(() => {
        setHudActive(true);
        addLog("SYSTEM_GUIDE: INITIALIZING...");
        addLog("INTERFACE_SCAN: OPTIMAL");
      }, 500);
    }

    window.addEventListener('al-lord-start-onboarding', startTutorial);
    return () => window.removeEventListener('al-lord-start-onboarding', startTutorial);
  }, []);

  useEffect(() => {
    setInteractionCompleted(false);
    if (isVisible && hudActive) {
      addLog(`CHAPTER_LOADED: ${steps[currentStep].id}`);
    }
  }, [currentStep, isVisible, hudActive]);

  const addLog = (msg: string) => {
    setTerminalLogs(prev => [...prev.slice(-4), `> ${msg}`]);
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      gsap.to(contentRef.current, {
        opacity: 0,
        x: isRtl ? 50 : -50,
        duration: 0.3,
        onComplete: () => {
          setCurrentStep(c => c + 1);
          gsap.fromTo(contentRef.current, 
            { opacity: 0, x: isRtl ? -50 : 50 },
            { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }
          );
        }
      });
    } else {
      exitTutorial();
    }
  };

  const exitTutorial = () => {
    gsap.to(containerRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.8,
      onComplete: () => {
        setShowSwordAnimation(true);
        localStorage.setItem("al-lord-onboarding-completed", "true");
      }
    });
  };

  if (!isVisible) return null;

  if (showSwordAnimation) {
    return <SwordAnimation onComplete={() => setIsVisible(false)} />;
  }

  const current = steps[currentStep];

  return (
    <div 
      ref={containerRef}
      className={`fixed inset-0 z-[9999] bg-[#fcfaf2] flex flex-col md:flex-row overflow-hidden select-none transition-opacity duration-1000 ${hudActive ? 'opacity-100' : 'opacity-0'}`}
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Background HUD Layers */}
      <div className="absolute inset-0 hud-grid opacity-[0.05]"></div>
      <div className="hud-scanline opacity-10"></div>

      {/* Sidebar - Navigation Chapters */}
      <div className="w-full md:w-80 border-b-4 md:border-b-0 md:border-r-4 border-black/10 bg-white/80 backdrop-blur-xl z-20 flex flex-col p-6 md:p-10 shadow-[20px_0_50px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-[#ccff00] flex items-center justify-center border-4 border-black shadow-[4px_4px_0px_#ff5e00]">
            <Cpu className="w-7 h-7 text-black" />
          </div>
          <div>
            <h2 className="text-xl font-black text-black leading-none uppercase">AL LORD</h2>
            <span className="text-[10px] font-black text-[#ff5e00] tracking-[0.3em] uppercase">SYSTEM_GUIDE_v4.0</span>
          </div>
        </div>

        <div className="flex-1 space-y-4">
          {steps.map((step, i) => (
            <div 
              key={step.id}
              className={`flex items-center gap-4 p-4 border-2 transition-all duration-500 ${i === currentStep ? 'bg-black text-white border-black shadow-[4px_4px_0px_#ccff00]' : 'bg-transparent text-black/40 border-black/10 opacity-60'}`}
            >
              <div className="text-xs font-black">0{i+1}</div>
              <div className="text-xs font-black uppercase tracking-widest">{step.id}</div>
              {i === currentStep && <Activity className="w-4 h-4 ml-auto text-white animate-pulse" />}
            </div>
          ))}
        </div>

        {/* Terminal Logs Footer */}
        <div className="mt-auto pt-8 border-t-2 border-black/10 hidden md:block">
           <div className="space-y-1.5">
              {terminalLogs.map((log, i) => (
                <p key={i} className="text-[9px] font-mono text-[#ff5e00] opacity-80 truncate">
                   {log}
                </p>
              ))}
           </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative flex flex-col items-center justify-center p-8 md:p-20 z-10">
        {/* Decorative corner accents */}
        <div className="absolute top-10 left-10 w-12 h-12 border-t-4 border-l-4 border-black/20"></div>
        <div className="absolute top-10 right-10 w-12 h-12 border-t-4 border-r-4 border-black/20"></div>
        <div className="absolute bottom-10 left-10 w-12 h-12 border-b-4 border-l-4 border-black/20"></div>
        <div className="absolute bottom-10 right-10 w-12 h-12 border-b-4 border-r-4 border-black/20"></div>

        <div ref={contentRef} className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center">
          {/* Text Side */}
          <div className={`flex flex-col ${isRtl ? 'items-end text-right' : 'items-start text-left'}`}>
            <div className="flex items-center gap-4 mb-8 text-[#ff5e00]">
              {current.icon}
              <span className="text-xs font-black uppercase tracking-[0.5em]">{t("CHAPTER", "الفصل")} 0{currentStep + 1}</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-black text-black uppercase leading-none mb-8 tracking-tighter">
              {current.title}
            </h1>
            <p className="text-lg md:text-2xl font-bold text-black/60 leading-relaxed mb-12">
              {current.desc}
            </p>
            
            <div className="space-y-4">
              {current.points.map((point, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className="w-2 h-2 bg-purple-600 rounded-full group-hover:scale-150 transition-transform"></div>
                  <span className="text-sm font-black text-black/80 uppercase tracking-widest">{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Side */}
          <div className="relative group">
             <div className="absolute -inset-4 border-4 border-purple-600/30 rotate-3 group-hover:rotate-0 transition-transform duration-700"></div>
             <div className="absolute -inset-4 border-4 border-black/10 -rotate-3 group-hover:rotate-0 transition-transform duration-700"></div>
             <div className="relative w-full aspect-video border-4 border-black overflow-hidden shadow-[20px_20px_0px_#ccff00]">
                <img 
                  src={current.image} 
                  alt={current.id}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
                
                {/* Overlay Icon */}
                <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10 bg-[#ccff00] p-4 border-4 border-black text-black shadow-[4px_4px_0px_#ff5e00]">
                  {current.icon}
                </div>
             </div>
          </div>
        </div>

        {/* Navigation Button */}
        <div className="mt-20 md:mt-32 flex flex-col items-center gap-8">
          <button 
            onClick={nextStep}
            className="group relative bg-black text-white font-black uppercase text-xl md:text-3xl px-12 md:px-24 py-6 md:py-8 border-4 border-black shadow-[10px_10px_0px_#ccff00] hover:shadow-[15px_15px_0px_#ff5e00] hover:-translate-y-1 transition-all"
          >
            <span className="flex items-center gap-4">
              {currentStep === steps.length - 1 ? t("ENTER THE HUB", "دخول المركز") : t("NEXT CHAPTER", "الفصل التالي")}
              <ArrowRight className={`w-8 h-8 ${isRtl ? 'rotate-180' : ''}`} />
            </span>
          </button>
          
          <button 
            onClick={exitTutorial}
            className="text-[10px] font-black text-black/30 uppercase tracking-[0.5em] hover:text-[#ff5e00] transition-colors"
          >
            {t("SKIP SYSTEM GUIDE", "تخطي الدليل التعريفي")}
          </button>
        </div>
      </div>
    </div>
  );
}
