import React, { useEffect } from "react";
import { X, User } from "lucide-react";
import { useOrders } from "./OrderContext";
import { useLang } from "./LangContext";
import { ChatContainer } from "./ChatContainer";

interface UserOrderChatModalProps {
  orderId: string;
  onClose: () => void;
}

export function UserOrderChatModal({ orderId, onClose }: UserOrderChatModalProps) {
  const { orders, addChatMessage, markAsRead } = useOrders();
  const { t } = useLang();
  const order = orders.find(o => o.id === orderId);

  useEffect(() => {
    if (order) {
      markAsRead(orderId, 'user');
    }
  }, [orderId]);

  if (!order) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-2xl bg-[#fffbf0] border-8 border-black shadow-[15px_15px_0px_#000] flex flex-col h-[85vh]">
        
        {/* Header */}
        <div className="p-6 border-b-8 border-black bg-[var(--c-purple)] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <div className="bg-white p-2 border-4 border-black rotate-3 shadow-[4px_4px_0px_#000]">
              <User className="w-6 h-6 text-black" />
            </div>
            <div>
              <h3 className="text-xl font-black uppercase leading-none">{t("Service Chat", "دردشة الخدمة")}</h3>
              <p className="text-[10px] font-bold opacity-70 mt-1 uppercase tracking-widest">#{orderId} - {order.gameName}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 bg-white border-4 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_#000] active:translate-y-1 active:shadow-none"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Status Banner */}
        <div className="bg-black text-[#ccff00] p-2 text-center text-[10px] font-black uppercase tracking-widest border-b-4 border-black shrink-0">
          {t("Admin is reviewing your request. Response time: ~20 mins.", "المسؤول يراجع طلبك الآن. وقت الرد التقريبي: 20 دقيقة.")}
        </div>

        {/* Messages Area Integrated */}
        <div className="flex-1 overflow-hidden">
          <ChatContainer 
            messages={order.messages || []}
            onSendMessage={(text) => addChatMessage(orderId, 'user', text)}
            isAdmin={false}
            orderId={orderId}
            title={order.gameName}
            subtitle={order.packageName}
          />
        </div>
      </div>
    </div>
  );
}
