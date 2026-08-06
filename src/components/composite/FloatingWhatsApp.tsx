import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, getGeneralWhatsAppUrl } from '../../lib/whatsapp';
import { trackWhatsAppClick } from '../../lib/analytics';

interface FloatingWhatsAppProps {
  customMessage?: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ customMessage }) => {
  const url = customMessage ? buildWhatsAppUrl(customMessage) : getGeneralWhatsAppUrl();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group animate-bounce-subtle">
      {/* Tooltip on hover */}
      <div className="hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 text-white text-xs font-bold py-2 px-3 rounded-lg shadow-lg whitespace-nowrap pointer-events-none">
        راسلنا عبر واتساب مباشرة 💬
      </div>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick({ source: 'floating_widget', message: customMessage })}
        className="w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] hover:bg-[#1DA851] text-slate-950 rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-white ring-4 ring-[#25D366]/20"
        aria-label="تواصل معنا عبر واتساب"
        title="تواصل معنا عبر واتساب"
      >
        <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-slate-950 text-slate-950" />
      </a>
    </div>
  );
};
