import React from 'react';
import { PageId } from '../types';
import { CORE_SERVICES, ADDITIONAL_SERVICES } from '../content';
import { ServiceCard } from '../components/composite/ServiceCard';
import { Button } from '../components/primitives/Button';
import { getGeneralWhatsAppUrl } from '../lib/whatsapp';
import { ShieldCheck, MessageCircle, Sparkles, ArrowLeft } from 'lucide-react';

interface ServicesOverviewTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const ServicesOverviewTemplate: React.FC<ServicesOverviewTemplateProps> = ({
  onNavigate,
}) => {
  return (
    <div className="space-y-12 py-6 text-right">
      {/* Page Hero */}
      <section className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="inline-flex items-center gap-2 bg-[#E6F1FA] text-[#0A6EBD] px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-[#0A6EBD]/20">
          <ShieldCheck className="w-4 h-4 text-[#0A6EBD]" />
          <span>خدمات صيدلانية متكاملة</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          كل ما تحتاجه لصحتك ورعاية عائلتك في مكان واحد
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          ثمانِ خدمات أساسية مصممة لتوفير وقتك وراحة بالك، بالإضافة لتوفير كافة المستلزمات الطبية ومستحضرات التجميل وألبان الأطفال عند الطلب.
        </p>
      </section>

      {/* Core Services Section (Equal Weight 8 Cards) */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            الخدمات الصيدلانية والتمريضية الأساسية
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            اضغط على أي خدمة لمعرفة كافة التفاصيل وطريقة الطلب والتواصل المباشر.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={(slug) => onNavigate('service-detail', slug)}
            />
          ))}
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="bg-slate-50 p-8 rounded-2xl border border-slate-200 space-y-6">
        <div className="border-b border-slate-200 pb-3 flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-[#7C5CBF]" />
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
              منتجات ومستلزمات إضافية متوفرة عند الطلب
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              نوفر أجود الأنواع والتركيبات المعتمدة بحسب احتياجك.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ADDITIONAL_SERVICES.map((item) => (
            <div
              key={item.id}
              onClick={() => onNavigate('service-detail', item.slug)}
              className="bg-white p-5 rounded-xl border border-slate-200 hover:border-[#0A6EBD] transition-all cursor-pointer space-y-2 group"
            >
              <h3 className="font-bold text-base text-slate-900 group-hover:text-[#0A6EBD] transition-colors">
                {item.titleAr}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {item.shortDescAr}
              </p>
              <div className="pt-2 flex items-center gap-1 text-xs font-bold text-[#0A6EBD]">
                <span>تفاصيل المنتجات والطلب</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 text-center">
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
          >
            <Button
              variant="primary-whatsapp"
              size="lg"
              icon={<MessageCircle className="w-5 h-5 fill-slate-950" />}
            >
              استفسر عن أي منتج أو دواء غير مدرج الآن
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};
