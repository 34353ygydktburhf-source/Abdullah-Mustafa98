import React, { createContext, useContext, useState } from "react";

export interface Coupon {
  id: string;
  code: string;
  discount: number;
  type: "percentage" | "fixed";
  expiryDate?: string;
  isActive: boolean;
}

const DEFAULT_COUPONS: Coupon[] = [
  { id: "c1", code: "LORD15", discount: 15, type: "percentage", isActive: true },
  { id: "c2", code: "WELCOME", discount: 20, type: "fixed", isActive: true }
];

interface CouponContextType {
  coupons: Coupon[];
  addCoupon: (coupon: Omit<Coupon, "id">) => void;
  updateCoupon: (id: string, updates: Partial<Coupon>) => void;
  removeCoupon: (id: string) => void;
  validateCoupon: (code: string) => Coupon | null;
}

const CouponContext = createContext<CouponContextType | undefined>(undefined);

export const useCoupons = () => {
  const context = useContext(CouponContext);
  if (!context) throw new Error("useCoupons must be used within CouponProvider");
  return context;
};

export const CouponProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const stored = localStorage.getItem("al-lord-coupons");
    const parsed = stored ? JSON.parse(stored) : DEFAULT_COUPONS;
    
    // Ensure WELCOME coupon always exists
    if (!parsed.find((c: Coupon) => c.code === "WELCOME")) {
      const welcomeCoupon = DEFAULT_COUPONS.find(c => c.code === "WELCOME");
      if (welcomeCoupon) parsed.push(welcomeCoupon);
    }
    return parsed;
  });

  const saveCoupons = (newCoupons: Coupon[]) => {
    setCoupons(newCoupons);
    localStorage.setItem("al-lord-coupons", JSON.stringify(newCoupons));
  };

  const addCoupon = (coupon: Omit<Coupon, "id">) => {
    const newCoupon: Coupon = { ...coupon, id: "cpn-" + Math.random().toString(36).substring(2, 9) };
    saveCoupons([...coupons, newCoupon]);
  };

  const updateCoupon = (id: string, updates: Partial<Coupon>) => {
    saveCoupons(coupons.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const removeCoupon = (id: string) => {
    saveCoupons(coupons.filter((c) => c.id !== id));
  };

  const validateCoupon = (code: string) => {
    const found = coupons.find((c) => {
      const isCodeMatch = c.code.toUpperCase() === code.trim().toUpperCase() && c.isActive;
      if (!isCodeMatch) return false;
      
      if (c.expiryDate) {
        const expiry = new Date(c.expiryDate);
        if (expiry < new Date()) return false;
      }
      
      return true;
    });
    return found || null;
  };

  return (
    <CouponContext.Provider value={{ coupons, addCoupon, updateCoupon, removeCoupon, validateCoupon }}>
      {children}
    </CouponContext.Provider>
  );
};
