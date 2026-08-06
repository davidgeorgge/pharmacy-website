import React from 'react';
import { PageId } from '../types';
import { DeliveryRequestForm } from '../components/forms/DeliveryRequestForm';
import { Button } from '../components/primitives/Button';
import { RelatedServices } from '../components/composite/RelatedServices';
import { getServiceWhatsAppUrl } from '../lib/whatsapp';
import { MessageCircle, Truck, Clock, MapPin, CheckCircle2 } from 'lucide-react';

interface DeliveryTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const DeliveryTemplate: React.FC<DeliveryTemplateProps> = ({ onNavigate }) => {
  const whatsappUrl = getServiceWhatsAppUrl(
    'خدمة التوصيل',
    'مرحبًا، أرغب في طلب توصيل دواء/منتج إلى عنواني بالمحلة الكبرى.'
  );

  return (
    <div className="space-y-10 py-6 text-right">
      <section className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-emerald-200">
          <Truck className="w-4 h-4" />
          <span>خدمة توصيل سريعة وآمنة</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          توصيل الأدوية والمنتجات إلى باب منزلكم بالمحلة الكبرى
        </h1>

        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
          لا داعي للتنقل أو الخروج في الأوقات الصعبة. نوصل أدويتك ومستلزماتك الصحية بحرص وأمان طوال ساعات العمل.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#0A6EBD]" />
              <span>سرعة التوصيل</span>
            </div>
            <p className="text-slate-600">توصيل خلال ٣٠ إلى ٦٠ دقيقة داخل المحلة.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#0A6EBD]" />
              <span>نطاق التغطية</span>
            </div>
            <p className="text-slate-600">جميع أحياء ومناطق المحلة الكبرى.</p>
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
            <div className="font-bold text-slate-900 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0A6EBD]" />
              <span>حفظ دقيق للأدوية</span>
            </div>
            <p className="text-slate-600">حقائب حفظ مخصصة وحفاظ على درجة الحرارة.</p>
          </div>
        </div>

        <div className="pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <Button
              variant="primary-whatsapp"
              size="lg"
              icon={<MessageCircle className="w-5 h-5 fill-slate-950" />}
            >
              اطلب التوصيل الآن عبر واتساب
            </Button>
          </a>
        </div>
      </section>

      {/* Form Fallback */}
      <section className="space-y-4">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
          ── أو سجل بيانات طلب التوصيل أدناه ──
        </div>
        <DeliveryRequestForm />
      </section>

      {/* Related Services */}
      <RelatedServices
        currentServiceSlug="delivery-service"
        onSelectService={(slug) => onNavigate('service-detail', slug)}
        onNavigate={onNavigate}
      />
    </div>
  );
};
