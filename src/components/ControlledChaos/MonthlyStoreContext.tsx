import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useNotifications } from "./NotificationContext";

export type MonthlyStoreStatus = 'idle' | 'spinning' | 'confirmed' | 'burned';

interface MonthlyStoreContextType {
  isOpen: boolean;
  isEventActive: boolean;
  status: MonthlyStoreStatus;
  discount: number | null;
  activeGames: string[];
  selectedGameId: string | null;
  timeLeft: number;
  probabilities: {
    common: number;
    medium: number;
    rare: number;
  };
  openStore: () => void;
  closeStore: () => void;
  spin: () => void;
  confirmDiscount: () => void;
  selectGame: (gameId: string) => void;
  burnChance: () => void;
  setProbabilityConfig: (config: any) => void;
  setEventActive: (active: boolean) => void;
  resetEvent: () => void;
  setActiveGames: (games: string[]) => void;
  setTimeLeft: (time: number) => void;
}

const MonthlyStoreContext = createContext<MonthlyStoreContextType | undefined>(undefined);

export function MonthlyStoreProvider({ children }: { children: ReactNode }) {
  const [isEventActive, setIsEventActive] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<MonthlyStoreStatus>('idle');
  const [discount, setDiscount] = useState<number | null>(null);
  const [selectedGameId, setSelectedGameId] = useState<string | null>(null);
  const [activeGames, setActiveGames] = useState<string[]>(["pubg-mobile", "free-fire", "e-football"]);
  const [timeLeft, setTimeLeft] = useState(3 * 24 * 60 * 60); // 3 days default
  const [probabilities, setProbabilities] = useState({
    common: 50, // 50% chance for 5-20% discount
    medium: 35, // 35% chance for 20-50% discount
    rare: 15    // 15% chance for 50-85% discount
  });

  const { addNotification } = useNotifications();

  // Persist state
  useEffect(() => {
    const saved = localStorage.getItem("al-lord-monthly-store-state");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setStatus(parsed.status || 'idle');
        setDiscount(parsed.discount || null);
        setSelectedGameId(parsed.selectedGameId || null);
        setIsEventActive(parsed.isEventActive !== undefined ? parsed.isEventActive : true);
        if (parsed.activeGames) setActiveGames(parsed.activeGames);
        if (parsed.timeLeft) setTimeLeft(parsed.timeLeft);
        if (parsed.probabilities) setProbabilities(parsed.probabilities);
      } catch (e) {
        console.error("Failed to parse monthly store state", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("al-lord-monthly-store-state", JSON.stringify({ 
      status, discount, selectedGameId, isEventActive, activeGames, timeLeft, probabilities 
    }));
  }, [status, discount, selectedGameId, isEventActive, activeGames, timeLeft, probabilities]);

  // Timer logic
  useEffect(() => {
    if (isEventActive && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsEventActive(false);
          return 0;
        }
        return prev - 1;
      }), 1000);
      return () => clearInterval(timer);
    }
  }, [isEventActive, timeLeft]);

  const spin = () => {
    if (!isEventActive || status !== 'idle') return;
    setStatus('spinning');
    
    // The actual selection logic
    const roll = Math.random() * 100;
    let finalDiscount = 5;

    if (roll < probabilities.rare) {
      finalDiscount = Math.floor(Math.random() * (85 - 50 + 1) + 50);
    } else if (roll < (probabilities.rare + probabilities.medium)) {
      finalDiscount = Math.floor(Math.random() * (50 - 20 + 1) + 20);
    } else {
      finalDiscount = Math.floor(Math.random() * (20 - 5 + 1) + 5);
    }

    setDiscount(finalDiscount);
  };

  const confirmDiscount = () => {
    setStatus('confirmed');
    addNotification("تم تفعيل الخصم!", `لقد حصلت على خصم ${discount}%! اختر اللعبة التي ترغب في تطبيق الخصم عليها الآن.`, "success");
  };

  const selectGame = (gameId: string) => {
    if (status !== 'confirmed' || selectedGameId) return;
    setSelectedGameId(gameId);
    addNotification("تم اختيار اللعبة!", "تم تثبيت الخصم على هذه اللعبة بنجاح.", "success");
  };

  const burnChance = () => {
    setStatus('burned');
    setIsOpen(false);
    addNotification("فرصة ضائعة", "لقد خسرت فرصتك في المتجر الشهري لهذا الشهر.", "error");
  };

  const resetEvent = () => {
    setStatus('idle');
    setDiscount(null);
    setSelectedGameId(null);
    setTimeLeft(3 * 24 * 60 * 60);
    setIsEventActive(true);
    addNotification("إعادة تعيين", "تمت إعادة تعيين حالة المتجر الشهري.", "info");
  };

  const openStore = () => {
    if (!isEventActive) {
      addNotification("تنبيه", "المتجر الشهري غير نشط حالياً.", "warning");
      return;
    }
    if (status === 'burned') {
      addNotification("تنبيه", "لقد تم حرق فرصتك لهذا الشهر.", "warning");
      return;
    }
    setIsOpen(true);
  };

  const closeStore = () => setIsOpen(false);

  const setProbabilityConfig = (config: any) => setProbabilities(config);

  return (
    <MonthlyStoreContext.Provider value={{ 
      isOpen, status, discount, selectedGameId, activeGames, timeLeft, probabilities,
      openStore, closeStore, spin, confirmDiscount, selectGame, burnChance, setProbabilityConfig,
      isEventActive, setEventActive: setIsEventActive, resetEvent, setActiveGames, setTimeLeft
    }}>
      {children}
    </MonthlyStoreContext.Provider>
  );
}

export function useMonthlyStore() {
  const context = useContext(MonthlyStoreContext);
  if (!context) throw new Error("useMonthlyStore must be used within MonthlyStoreProvider");
  return context;
}
