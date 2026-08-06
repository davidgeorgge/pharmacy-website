import React from 'react';
import { PageId } from '../types';
import { Button } from '../components/primitives/Button';
import { getGeneralWhatsAppUrl } from '../lib/whatsapp';
import { MessageCircle, Home, AlertTriangle } from 'lucide-react';

interface NotFoundTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const NotFoundTemplate: React.FC<NotFoundTemplateProps> = ({ onNavigate }) => {
  return (
    <div className="py-16 text-center space-y-6 max-w-xl mx-auto">
      <div className="w-20 h-20 bg-amber-100 text-amber-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
        <AlertTriangle className="w-10 h-10" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          خطأ 404 — الصفحة غير موجودة
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
          عذرًا، الصفحة التي تبحث عنها غير متاحة
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          قد تكون الصفحة انتقلت أو العنوان مكتوب بطريقة غير صحيحة. يمكنك العودة للصفحة الرئيسية أو الاستفسار مباشرة عبر واتساب.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
        <Button
          variant="primary-blue"
          onClick={() => onNavigate('home')}
          icon={<Home className="w-4 h-4" />}
        >
          العودة للرئيسية
        </Button>

        <a
          href={getGeneralWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            variant="primary-whatsapp"
            icon={<MessageCircle className="w-4 h-4 fill-slate-950" />}
          >
            تواصل معنا عبر واتساب
          </Button>
        </a>
      </div>
    </div>
  );
};
