import React from "react";
import { Flame, MousePointer2, Gamepad2, Star, Trophy, Sparkles, Heart, Bell, Zap, Package, MessageCircle, Plus, X, User, LogIn, LogOut, Search, Filter, ArrowUpRight, ArrowLeft, Languages, Loader2, CheckCircle, Smartphone, Monitor } from "lucide-react";

interface BrutalEmojiProps {
  type: 'fire' | 'down' | 'game' | 'star' | 'trophy' | 'sparkle' | 'heart' | 'bell' | 'zap' | 'package' | 'chat' | 'plus' | 'close' | 'user' | 'login' | 'logout' | 'search' | 'filter' | 'arrow-up-right' | 'arrow-left' | 'lang' | 'loader' | 'check' | 'mobile' | 'pc';
  size?: number;
  className?: string;
  color?: string;
  shadowColor?: string;
}

export const BrutalEmoji: React.FC<BrutalEmojiProps> = ({ 
  type, 
  size = 24, 
  className = "", 
  color = "currentColor", 
  shadowColor = "rgba(0,0,0,0.5)" 
}) => {
  const IconComponent = {
    fire: Flame,
    down: MousePointer2,
    game: Gamepad2,
    star: Star,
    trophy: Trophy,
    sparkle: Sparkles,
    heart: Heart,
    bell: Bell,
    zap: Zap,
    package: Package,
    chat: MessageCircle,
    plus: Plus,
    close: X,
    user: User,
    login: LogIn,
    logout: LogOut,
    search: Search,
    filter: Filter,
    "arrow-up-right": ArrowUpRight,
    "arrow-left": ArrowLeft,
    lang: Languages,
    loader: Loader2,
    check: CheckCircle,
    mobile: Smartphone,
    pc: Monitor
  }[type];

  if (!IconComponent) return null;

  // Custom styling for the "Brutal" look
  const brutalStyle = {
    filter: `drop-shadow(2px 2px 0px ${shadowColor})`,
    strokeWidth: 3,
  };

  return (
    <div className={`inline-flex items-center justify-center ${className}`}>
      <IconComponent 
        size={size} 
        style={brutalStyle} 
        className={`${color.startsWith('#') || color.startsWith('var') ? '' : color}`} 
        color={color.startsWith('#') || color.startsWith('var') ? color : undefined}
      />
    </div>
  );
};
