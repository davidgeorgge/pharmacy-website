import React from 'react';
import { PageId } from '../types';
import { ALL_SERVICES } from '../content/services';
import { CONTACT_DATA } from '../content';
import { Button } from '../components/primitives/Button';
import { RelatedServices } from '../components/composite/RelatedServices';
import { getServiceWhatsAppUrl } from '../lib/whatsapp';
import {
  MessageCircle,
  Phone,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface ServiceDetailTemplateProps {
  serviceSlug: string;
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const ServiceDetailTemplate: React.FC<ServiceDetailTemplateProps> = ({
  serviceSlug,
  onNavigate,
}) => {
  const service = ALL_SERVICES.find((s) => s.slug === serviceSlug) || ALL_SERVICES[0];
  const whatsappUrl = getServiceWhatsAppUrl(service.titleAr, service.whatsappMessageAr);

  return (
    <div className="space-y-10 py-6 text-right">
      {/* Main Service Content Box */}
      <section className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="w-12 h-12 bg-[#E6F1FA] text-[#0A6EBD] rounded-xl flex items-center justify-center font-bold shrink-0">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <span className="text-xs font-bold text-[#0A6EBD] bg-[#E6F1FA] px-3 py-1 rounded-full border border-[#0A6EBD]/20">
              خدمة صيدلانية معتمدة
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              {service.titleAr}
            </h1>
          </div>
        </div>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
          {service.fullDescAr}
        </p>

        {/* Primary Context-Specific CTAs */}
        <div className="pt-4 p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
          <h3 className="font-bold text-sm text-slate-900">
            اطلب الخدمة أو استفسر عن كافة التفاصيل مباشرة:
          </h3>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button
                variant="primary-whatsapp"
                size="lg"
                fullWidth
                icon={<MessageCircle className="w-6 h-6 fill-slate-950" />}
              >
                {service.ctaTextAr}
              </Button>
            </a>

            <a href={`tel:${CONTACT_DATA.phone}`} className="sm:w-auto">
              <Button
                variant="secondary"
                size="lg"
                icon={<Phone className="w-5 h-5 text-[#0A6EBD]" />}
              >
                اتصال هاتفي: <span dir="ltr" className="inline-block">{CONTACT_DATA.displayPhone}</span>
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Related Services Row */}
      <RelatedServices
        currentServiceSlug={service.slug}
        onSelectService={(slug) => onNavigate('service-detail', slug)}
        onNavigate={onNavigate}
        className="pt-4"
      />

      {/* Bottom Navigation Back */}
      <div className="pt-4 text-left">
        <Button
          variant="tertiary"
          onClick={() => onNavigate('services')}
          icon={<ArrowRight className="w-4 h-4" />}
        >
          العودة لقائمة جميع الخدمات
        </Button>
      </div>
    </div>
  );
};
