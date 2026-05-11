import React, { useState, useEffect, useRef } from "react";
import { Send, ShieldCheck, User, Image as ImageIcon, ExternalLink, Link as LinkIcon, Zap, Video, Phone, SkipForward, X, MessageCircle, Copy, CheckCircle2 } from "lucide-react";
import { useLang } from "./LangContext";
import { useSettings } from "./SettingsContext";

export interface ChatMessage {
  id: string;
  sender: 'user' | 'admin' | 'system';
  text: string;
  timestamp: string;
  type?: 'text' | 'link' | 'action' | 'quick_reply' | 'video';
  metadata?: {
    url?: string;
    label?: string;
    image?: string;
    video?: string;
  };
  quickReplies?: string[];
}

interface ChatContainerProps {
  messages: ChatMessage[];
  onSendMessage: (text: string, type?: 'text' | 'link' | 'action' | 'quick_reply' | 'video', metadata?: any, quickReplies?: string[]) => void;
  isAdmin?: boolean;
  orderId: string;
  title: string;
  subtitle: string;
  userContact?: string;
}

export function ChatContainer({ messages, onSendMessage, isAdmin = false, orderId, title, subtitle, userContact }: ChatContainerProps) {
  const { t, lang } = useLang();
  const { settings } = useSettings();
  const [msgInput, setMsgInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Admin-only special tools state
  const [showAdminTools, setShowAdminTools] = useState(false);
  const [specialLink, setSpecialLink] = useState({ url: "", label: "" });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!msgInput.trim()) return;
    onSendMessage(msgInput);
    setMsgInput("");
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onSendMessage(t("Sent an image", "أرسل صورة"), 'text', { image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create a temporary video element to check duration
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => {
        window.URL.revokeObjectURL(video.src);
        if (video.duration > 60) {
          alert(lang === 'ar' ? "الفيديو يجب أن يكون أقل من دقيقة" : "Video must be less than 1 minute");
          return;
        }
        
        const reader = new FileReader();
        reader.onloadend = () => {
          onSendMessage(t("Sent a video", "أرسل فيديو"), 'video', { video: reader.result as string });
        };
        reader.readAsDataURL(file);
      };
      video.src = URL.createObjectURL(file);
    }
  };

  const handleQuickReplyClick = (reply: string) => {
    if (reply === t("Skip Questions", "تخطي الأسئلة") || reply === "Skip Questions" || reply === "تخطي الأسئلة") {
      onSendMessage(t("I want to skip questions and speak with admin", "أريد تخطي الأسئلة والتحدث مع المسؤول مباشرة"), 'text');
    } else if (reply === t("Contact WhatsApp", "تواصل واتساب") || reply === "Contact WhatsApp" || reply === "تواصل واتساب") {
      const targetPhone = isAdmin ? userContact : settings.whatsappNumber;
      if (!targetPhone) {
        alert(lang === 'ar' ? "رقم الهاتف غير متاح" : "Phone number not available");
        return;
      }
      window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(t("Hello, I am inquiring about order #" + orderId, "مرحباً، أود الاستفسار عن الطلب رقم " + orderId))}`, "_blank");
    } else {
      onSendMessage(reply);
    }
  };

  const handleSendSpecialLink = () => {
    if (!specialLink.url || !specialLink.label) return;
    onSendMessage(specialLink.label, 'link', { url: specialLink.url, label: specialLink.label });
    setSpecialLink({ url: "", label: "" });
    setShowAdminTools(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#fffbf0] overflow-hidden">
      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px] bg-opacity-5">
        {messages.map((msg, idx) => {
          const isMe = isAdmin ? msg.sender === 'admin' : msg.sender === 'user';
          const isSystem = msg.sender === 'system';
          
          return (
            <div key={msg.id || idx} className={`flex ${isSystem ? 'justify-center' : (isMe ? 'justify-end' : 'justify-start')} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
              <div className={`max-w-[85%] flex flex-col ${isSystem ? 'items-center w-full' : (isMe ? 'items-end' : 'items-start')}`}>
                {/* Message Bubble */}
                <div className={`px-4 py-3 border-4 border-black font-bold text-sm shadow-[4px_4px_0px_#000] ${
                  isSystem ? 'bg-black text-white text-center' : (msg.sender === 'admin' ? 'bg-[var(--c-purple)] text-white' : 'bg-[#ccff00] text-black')
                }`}>
                  {msg.metadata?.image ? (
                    <img src={msg.metadata.image} className="max-w-full h-auto border-2 border-black" />
                  ) : msg.type === 'video' ? (
                    <video src={msg.metadata?.video} controls className="max-w-full h-auto border-2 border-black" />
                  ) : msg.type === 'link' ? (
                    <div className="flex flex-col gap-2">
                       <p>{msg.text}</p>
                       <a 
                        href={msg.metadata?.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-white text-black px-3 py-2 border-2 border-black shadow-[2px_2px_0px_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all uppercase text-[10px] font-black"
                       >
                         <ExternalLink className="w-3 h-3" />
                         {msg.metadata?.label || t("Open Link", "فتح الرابط")}
                       </a>
                    </div>
                  ) : msg.metadata?.sticker === 'shipped' ? (
                    <div className="flex flex-col items-center gap-2 p-2 bg-[var(--c-lime)] border-2 border-black">
                       <CheckCircle2 className="w-12 h-12 text-black" />
                       <span className="font-black uppercase text-xl tracking-widest text-black">{t("SHIPPED", "تم الشحن")}</span>
                    </div>
                  ) : (
                    msg.text.split('\n').map((line, i) => {
                      const regex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})|(\+?\d{6,15})/g;
                      const parts = [];
                      let lastIndex = 0;
                      let match;
                      while ((match = regex.exec(line)) !== null) {
                        if (match.index > lastIndex) {
                          parts.push(line.substring(lastIndex, match.index));
                        }
                        const matchStr = match[0];
                        parts.push(
                          <span key={match.index} className="inline-flex items-center gap-1 bg-black/10 px-1 border border-black/20 mx-1">
                            <span className="select-all font-mono">{matchStr}</span>
                            <button onClick={() => navigator.clipboard.writeText(matchStr)} className="text-black/50 hover:text-black" title={t("Copy", "نسخ")}>
                              <Copy className="w-3 h-3" />
                            </button>
                          </span>
                        );
                        lastIndex = regex.lastIndex;
                      }
                      if (lastIndex < line.length) {
                        parts.push(line.substring(lastIndex));
                      }
                      return <p key={i} className="py-0.5 leading-relaxed">{parts.length > 0 ? parts : line}</p>;
                    })
                  )}

                  {msg.type === 'quick_reply' && msg.quickReplies && (
                    <div className="mt-4 flex flex-wrap gap-2 justify-center">
                       {msg.quickReplies.map((reply, rid) => (
                         <button 
                           key={rid}
                           onClick={() => handleQuickReplyClick(reply)}
                           className="bg-white text-black border-2 border-black px-2 py-1 text-[10px] font-black uppercase hover:bg-[var(--c-lime)] transition-colors shadow-[2px_2px_0px_#000] active:shadow-none active:translate-x-0.5 active:translate-y-0.5"
                         >
                           {reply}
                         </button>
                       ))}
                    </div>
                  )}
                </div>
                
                {/* Timestamp & Meta */}
                <div className="flex items-center gap-2 mt-2 px-1">
                   <span className="text-[8px] font-black opacity-40 uppercase">{new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                   {msg.sender === 'admin' && <ShieldCheck className="w-3 h-3 text-[var(--c-purple)]" />}
                   {msg.sender === 'user' && <User className="w-3 h-3 opacity-30" />}
                   {msg.sender === 'system' && <Zap className="w-3 h-3 text-[var(--c-lime)]" />}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 md:p-6 border-t-8 border-black bg-white">
        {isAdmin && (
          <div className="mb-4 flex gap-2">
             <button 
              onClick={() => setShowAdminTools(!showAdminTools)}
              className={`px-3 py-1.5 border-2 border-black text-[10px] font-black uppercase transition-all shadow-[2px_2px_0px_#000] active:translate-y-0.5 active:shadow-none ${showAdminTools ? 'bg-black text-white' : 'bg-white text-black'}`}
             >
               {t("Admin Tools", "أدوات المسؤول")}
             </button>
          </div>
        )}

        {isAdmin && showAdminTools && (
          <div className="mb-6 p-4 border-4 border-black bg-[var(--c-lime)]/10 space-y-4 animate-in slide-in-from-bottom-2">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                   <label className="block text-[8px] font-black uppercase mb-1 opacity-50">{t("URL", "الرابط")}</label>
                   <input 
                    value={specialLink.url}
                    onChange={(e) => setSpecialLink({...specialLink, url: e.target.value})}
                    placeholder="https://..."
                    className="w-full border-2 border-black p-2 text-[10px] font-bold"
                   />
                </div>
                <div>
                   <label className="block text-[8px] font-black uppercase mb-1 opacity-50">{t("Button Label", "نص الزر")}</label>
                   <input 
                    value={specialLink.label}
                    onChange={(e) => setSpecialLink({...specialLink, label: e.target.value})}
                    placeholder={t("Click Here", "اضغط هنا")}
                    className="w-full border-2 border-black p-2 text-[10px] font-bold"
                   />
                </div>
             </div>
             <button 
              onClick={handleSendSpecialLink}
              className="w-full bg-black text-white py-2 border-2 border-black font-black uppercase text-[10px] hover:bg-[var(--c-purple)] transition-colors"
             >
               {t("Send Special Link", "إرسال رابط مميز")}
             </button>
             <button 
              onClick={() => {
                 onSendMessage(t("Order Shipped", "تم الشحن"), 'text', { sticker: 'shipped' });
                 setShowAdminTools(false);
              }}
              className="w-full bg-[#25D366] text-black py-2 border-2 border-black font-black uppercase text-[10px] hover:bg-white transition-colors flex items-center justify-center gap-2 mt-2"
             >
               <CheckCircle2 className="w-4 h-4" />
               {t("Send 'Shipped' Sticker", "إرسال ملصق 'تم الشحن'")}
             </button>
          </div>
        )}

        <div className="flex gap-2 sm:gap-3 flex-wrap sm:flex-nowrap">
          <input 
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept="image/*"
            onChange={handleImageUpload}
          />
          <input 
            type="file"
            ref={videoInputRef}
            className="hidden"
            accept="video/*"
            onChange={handleVideoUpload}
          />
          
          <div className="flex gap-2">
            <button 
              onClick={() => fileInputRef.current?.click()}
              title={t("Upload Image", "رفع صورة")}
              className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-black flex items-center justify-center bg-white hover:bg-[var(--c-lime)] transition-all shadow-[2px_2px_0px_#000] sm:shadow-[4px_4px_0px_#000] active:translate-y-1 active:shadow-none shrink-0"
            >
              <ImageIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button 
              onClick={() => videoInputRef.current?.click()}
              title={t("Upload Video (Max 1m)", "رفع فيديو (أقصى دقيقة)")}
              className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-black flex items-center justify-center bg-white hover:bg-[var(--c-lime)] transition-all shadow-[2px_2px_0px_#000] sm:shadow-[4px_4px_0px_#000] active:translate-y-1 active:shadow-none shrink-0"
            >
              <Video className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button 
              onClick={() => {
                const targetPhone = isAdmin ? userContact : settings.whatsappNumber;
                if (!targetPhone) {
                  alert(lang === 'ar' ? "رقم الهاتف غير متاح" : "Phone number not available");
                  return;
                }
                window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(t("Hello, I am inquiring about order #" + orderId, "مرحباً، أود الاستفسار عن الطلب رقم " + orderId))}`, "_blank");
              }}
              title={t("Contact WhatsApp", "تواصل واتساب")}
              className="w-10 h-10 sm:w-12 sm:h-12 border-4 border-black flex items-center justify-center bg-[#25D366] hover:bg-black hover:text-[#25D366] transition-all shadow-[2px_2px_0px_#000] sm:shadow-[4px_4px_0px_#000] active:translate-y-1 active:shadow-none shrink-0 text-white"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          <div className="flex-1 flex gap-2 sm:gap-3 min-w-[200px]">
            <input 
              value={msgInput}
              onChange={(e) => setMsgInput(e.target.value)}
              onKeyDown={(e) => { if(e.key === 'Enter') handleSend(); }}
              placeholder={isAdmin ? t("Type reply to user...", "اكتب رداً للمستخدم...") : t("Type message...", "اكتب رسالتك...")}
              className="flex-1 border-4 border-black p-3 font-bold text-sm focus:outline-none focus:bg-[var(--c-lime)]/5 transition-colors"
            />
            <button 
              onClick={handleSend}
              className={`px-4 sm:px-6 border-4 border-black font-black uppercase transition-all shadow-[4px_4px_0px_#000] sm:shadow-[6px_6px_0px_#000] active:translate-y-1 active:shadow-none ${
                isAdmin ? 'bg-black text-white hover:bg-[var(--c-purple)]' : 'bg-black text-[#ccff00] hover:bg-[var(--c-purple)] hover:text-white'
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
