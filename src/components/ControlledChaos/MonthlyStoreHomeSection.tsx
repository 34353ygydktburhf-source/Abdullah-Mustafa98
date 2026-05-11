import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowRight, Clock, Trophy, Target, Zap } from "lucide-react";
import { useMonthlyStore } from "./MonthlyStoreContext";
import { useLang } from "./LangContext";
import gsap from "gsap";

export function MonthlyStoreHomeSection() {
  const { isEventActive, timeLeft } = useMonthlyStore();
  const { t, lang } = useLang();
  const [formattedTime, setFormattedTime] = useState("");

  useEffect(() => {
    if (isEventActive) {
      gsap.from(".monthly-home-content", {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".monthly-home-section",
          start: "top 80%",
        }
      });
    }
  }, [isEventActive]);

  useEffect(() => {
    if (!isEventActive) return;
    
    const interval = setInterval(() => {
      const d = Math.floor(timeLeft / (24 * 3600));
      const h = Math.floor((timeLeft % (24 * 3600)) / 3600);
      const m = Math.floor((timeLeft % 3600) / 60);
      const s = timeLeft % 60;
      setFormattedTime(`${d}d ${h}h ${m}m ${s}s`);
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isEventActive, timeLeft]);

  if (!isEventActive) return null;

  return (
    <section className="monthly-home-section relative py-20 overflow-hidden bg-[var(--c-bg)] text-[var(--c-ink)] border-y-8 border-[var(--c-ink)]">
      {/* Brutalist Grid Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_1px,var(--c-ink)_1px,var(--c-ink)_2px),repeating-linear-gradient(90deg,transparent,transparent_1px,var(--c-ink)_1px,var(--c-ink)_2px)] [background-size:30px_30px]" />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-[var(--c-orange)] rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-pulse" />
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-[var(--c-purple)] rounded-full mix-blend-multiply filter blur-2xl opacity-40 animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-16 ${lang === 'ar' ? 'lg:flex-row-reverse' : ''}`}>
          
          {/* Visual Element - Brutalist Poster */}
          <div className="monthly-home-content relative w-full lg:w-1/2 aspect-video md:aspect-[4/3] group perspective-1000">
             {/* Offset Shadow */}
             <div className="absolute inset-0 bg-[var(--c-ink)] translate-x-3 translate-y-3 md:translate-x-6 md:translate-y-6" />
             
             {/* Main Card */}
             <div className="relative h-full bg-[var(--c-lime)] border-4 md:border-8 border-[var(--c-ink)] flex flex-col items-center justify-center overflow-hidden transition-transform duration-500 group-hover:-translate-y-2 group-hover:-translate-x-2 p-6 text-center">
                
                {/* Inner Pattern */}
                <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiMwMDAiLz48L3N2Zz4=')] [background-size:15px_15px]" />
                
                <div className="relative z-10 w-full h-full border-4 border-[var(--c-ink)] bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center p-6 md:p-8 transform rotate-[-2deg] group-hover:rotate-0 transition-all duration-500 shadow-[8px_8px_0px_rgba(0,0,0,1)]">
                   
                   <div className="absolute top-2 left-2 flex gap-1">
                      <div className="w-3 h-3 bg-red-500 border-2 border-[var(--c-ink)] rounded-full animate-bounce" />
                      <div className="w-3 h-3 bg-yellow-400 border-2 border-[var(--c-ink)] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                   </div>

                   <div className="w-20 h-20 md:w-24 md:h-24 bg-[var(--c-orange)] border-4 border-[var(--c-ink)] rounded-full flex items-center justify-center mb-6 shadow-[4px_4px_0px_#000] group-hover:scale-110 transition-transform duration-500">
                     <Trophy className="w-10 h-10 md:w-12 md:h-12 text-[var(--c-ink)]" />
                   </div>
                   
                   <div className="text-5xl md:text-7xl font-black tracking-tighter text-[var(--c-ink)] uppercase leading-none drop-shadow-[2px_2px_0px_#fff]">
                      UP TO <br/>
                      <span className="text-[var(--c-purple)] relative inline-block">
                         85%
                         <Zap className="absolute -top-4 -right-6 w-8 h-8 text-[var(--c-orange)] animate-pulse" />
                      </span> OFF
                   </div>

                   <div className="mt-4 bg-[var(--c-ink)] text-[var(--c-lime)] px-4 py-2 font-black uppercase text-xs tracking-widest border-2 border-[var(--c-ink)] -rotate-3">
                      {t("EPIC REWARDS", "مكافآت أسطورية")}
                   </div>
                </div>
             </div>
          </div>

          {/* Text Content */}
          <div className={`monthly-home-content w-full lg:w-1/2 text-center lg:text-left ${lang === 'ar' ? 'lg:text-right' : ''}`}>
             <div className={`inline-flex items-center gap-2 px-4 py-2 bg-[var(--c-orange)] text-[var(--c-ink)] font-black uppercase text-xs md:text-sm mb-6 border-4 border-[var(--c-ink)] shadow-[4px_4px_0px_#000] ${lang === 'ar' ? '-rotate-2' : 'rotate-2'}`}>
                <Sparkles className="w-4 h-4 md:w-5 md:h-5" /> {t("LIMITED TIME EVENT", "حدث لفترة محدودة")}
             </div>
             
             <h2 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-none mb-6 tracking-tighter text-[var(--c-ink)] drop-shadow-[4px_4px_0px_var(--c-lime)]">
                {t("MONTHLY EXCLUSIVE", "المتجر الشهري")} <br/>
                <span className="text-[var(--c-purple)] drop-shadow-[4px_4px_0px_#000] bg-white px-2 inline-block mt-2 border-4 border-[var(--c-ink)] -rotate-1">{t("LUCK BATTLE", "معركة الحظ")}</span>
             </h2>

             <p className="text-base md:text-xl font-bold mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed border-l-8 border-[var(--c-orange)] pl-4 bg-white/50 p-4 shadow-[4px_4px_0px_rgba(0,0,0,0.1)]" style={{ borderLeft: lang === 'ar' ? 'none' : '', borderRight: lang === 'ar' ? '8px solid var(--c-orange)' : '', paddingLeft: lang === 'ar' ? '1rem' : '1rem', paddingRight: lang === 'ar' ? '1rem' : '1rem' }}>
                {t("Enter the arena of luck. Spin the digital counter and claim a unique discount that applies to your favorite games all month long. Don't miss your one chance.", "ادخل ساحة الحظ. قم بتدوير العداد الرقمي واحصل على خصم فريد ينطبق على ألعابك المفضلة طوال الشهر. لا تفوت فرصتك الوحيدة.")}
             </p>

             <div className={`flex flex-col sm:flex-row items-center gap-6 ${lang === 'ar' ? 'sm:flex-row-reverse' : ''}`}>
                <Link 
                  to="/monthly-store"
                  className="group w-full sm:w-auto bg-[var(--c-ink)] text-[var(--c-lime)] px-8 py-5 font-black uppercase text-xl border-4 border-[var(--c-ink)] hover:bg-[var(--c-lime)] hover:text-[var(--c-ink)] transition-all shadow-[8px_8px_0px_var(--c-purple)] active:translate-y-2 active:translate-x-2 active:shadow-none flex items-center justify-center gap-3"
                >
                   {t("ENTER THE STORE", "ادخل المتجر")} 
                   <Target className="w-6 h-6 group-hover:rotate-90 transition-transform" />
                </Link>

                <div className="flex items-center gap-3 font-mono bg-white border-4 border-[var(--c-ink)] px-6 py-4 shadow-[6px_6px_0px_#000]">
                   <Clock className="w-6 h-6 text-[var(--c-orange)] animate-pulse" />
                   <span className="text-xl md:text-2xl font-black tracking-widest text-[var(--c-ink)]">{formattedTime}</span>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Decorative Text Marquee Background */}
      <div className="absolute -bottom-16 left-0 right-0 whitespace-nowrap opacity-[0.03] font-black text-[150px] uppercase pointer-events-none select-none overflow-hidden flex">
         <span className="animate-marquee-slow">
           LUCK_BASED_ECONOMY_SYSTEM_AL_LORD_STORES_EXCLUSIVE_LUCK_BASED_ECONOMY_SYSTEM_AL_LORD_STORES_EXCLUSIVE_
         </span>
      </div>
    </section>
  );
}
