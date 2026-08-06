import React from 'react';
import { PageId } from '../types';
import { MedicineAvailabilityForm } from '../components/forms/MedicineAvailabilityForm';
import { Button } from '../components/primitives/Button';
import { RelatedServices } from '../components/composite/RelatedServices';
import { getServiceWhatsAppUrl } from '../lib/whatsapp';
import { MessageCircle, Search, ShieldCheck } from 'lucide-react';

interface MedicineAvailabilityTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const MedicineAvailabilityTemplate: React.FC<MedicineAvailabilityTemplateProps> = ({
  onNavigate,
}) => {
  const primaryWhatsappUrl = getServiceWhatsAppUrl(
    'استفسار عن توفر دواء',
    'مرحبًا، أود الاستفسار عن توفر دواء مع صيدلية د. مينريت فائق.'
  );

  return (
    <div className="space-y-10 py-6 text-right">
      <section className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="inline-flex items-center gap-2 bg-[#E6F1FA] text-[#0A6EBD] px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-[#0A6EBD]/20">
          <Search className="w-4 h-4 text-[#0A6EBD]" />
          <span>خدمة الاستفسار الفوري عن الأدوية</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          الاستفسار والبحث عن توفر الأدوية والنواقص
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
          وفر وقتك وجهدك. أرسل اسم الدواء المطلوب أو صورة الروشتة وسنقوم بفحص توفره بالصيدلية فورًا وإفادتك بالسعر والبدائل إن وُجدت.
        </p>

        {/* Primary Fast Path Banner */}
        <div className="p-6 bg-[#E6F1FA] rounded-xl border border-[#0A6EBD]/30 space-y-3 pt-4 mt-2">
          <div className="flex items-center gap-2 font-bold text-sm text-[#0A6EBD]">
            <ShieldCheck className="w-5 h-5" />
            <span>الطريقة الأسرع للرد: تواصل عبر واتساب مباشر</span>
          </div>
          <p className="text-xs text-slate-700">
            أرسل اسم الدواء أو صورة الروشتة مباشرة وسيجيبك الصيدلي في الحال.
          </p>
          <a
            href={primaryWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <Button
              variant="primary-whatsapp"
              size="lg"
              icon={<MessageCircle className="w-5 h-5 fill-slate-950" />}
            >
              استفسر عن دواء عبر واتساب الآن
            </Button>
          </a>
        </div>
      </section>

      {/* Form Fallback Section */}
      <section className="space-y-4">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
          ── أو استخدم نموذج الاستفسار المباشر أدناه ──
        </div>
        <MedicineAvailabilityForm />
      </section>

      {/* Related Services */}
      <RelatedServices
        currentServiceSlug="finding-rare-medicines"
        onSelectService={(slug) => onNavigate('service-detail', slug)}
        onNavigate={onNavigate}
      />
    </div>
  );
};
