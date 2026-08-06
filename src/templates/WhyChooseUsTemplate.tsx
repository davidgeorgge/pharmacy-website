import React from 'react';
import { PageId } from '../types';
import { TrustBlock } from '../components/composite/TrustBlock';
import { PhotoGallery } from '../components/composite/PhotoGallery';
import { Testimonials } from '../components/composite/Testimonials';
import { Button } from '../components/primitives/Button';
import { getGeneralWhatsAppUrl } from '../lib/whatsapp';
import { ShieldCheck, MessageCircle, CheckCircle2 } from 'lucide-react';

interface WhyChooseUsTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const WhyChooseUsTemplate: React.FC<WhyChooseUsTemplateProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-12 py-6 text-right">
      <section className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="inline-flex items-center gap-2 bg-[#E6F1FA] text-[#0A6EBD] px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-[#0A6EBD]/20">
          <ShieldCheck className="w-4 h-4 text-[#0A6EBD]" />
          <span>المميزات والفروق الجوهرية</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          لماذا يختار أهالي المحلة الكبرى صيدليتنا؟
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl leading-relaxed">
          نحن نؤمن أن الصيدلية ليست مجرد مكان لبيع الأدوية، بل هي الخط الأول للرعاية الصحية. نتميز بالاستشارة الصادقة، توفير النواقص، والاهتمام الفردي بكل مريض.
        </p>
      </section>

      {/* Main Differentiators Grid */}
      <section className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs">
        <TrustBlock />
      </section>

      {/* Comparison Strengths Table/Card */}
      <section className="bg-slate-50 p-8 rounded-2xl border border-slate-200 space-y-6">
        <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-3">
          التزامنا الصريح تجاه كل مريض وعميل
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium text-slate-800">
          <div className="p-4 bg-white rounded-xl border border-slate-200 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-900 text-sm mb-1">
                توصيات صادقة وبدون مبالغة
              </div>
              <p className="text-slate-600 leading-relaxed">
                ننصحك بما تحتاج إليه فقط، ولا نوصي بأدوية أو مكملات غير ضرورية.
              </p>
            </div>
          </div>

          <div className="p-4 bg-white rounded-xl border border-slate-200 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-900 text-sm mb-1">
                البحث المخلص عن الأدوية النادرة
              </div>
              <p className="text-slate-600 leading-relaxed">
                نبذل قصارى جهدنا لمساعدتك في الحصول على النواقص دون مشقة.
              </p>
            </div>
          </div>

          <div className="p-4 bg-white rounded-xl border border-slate-200 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-900 text-sm mb-1">
                تمريض منزلي من أخصائيين مدربين
              </div>
              <p className="text-slate-600 leading-relaxed">
                خدمات الحقن والضغط في المنزل بأعلى مستويات التعقيم والاهتمام.
              </p>
            </div>
          </div>

          <div className="p-4 bg-white rounded-xl border border-slate-200 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold text-slate-900 text-sm mb-1">
                سرعة استجابة فائقة عبر واتساب
              </div>
              <p className="text-slate-600 leading-relaxed">
                لا نتركك تنتظر طويلًا، يجيبك صيدلي متمرس فورًا.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Real Photos */}
      <PhotoGallery />

      {/* Patient & Customer Testimonials */}
      <Testimonials />

      {/* CTA */}
      <section className="bg-[#0A6EBD] text-white p-8 sm:p-12 rounded-2xl text-center space-y-6 shadow-xl">
        <h2 className="text-2xl font-extrabold text-white">
          جرب خدماتنا بنفسك واستشر الصيدلي الآن
        </h2>
        <p className="text-xs sm:text-sm text-sky-100 max-w-lg mx-auto">
          نحن هنا لتلبية جميع احتياجاتك الدوائية والتمريضية بكل أمان وثقة.
        </p>
        <div className="pt-2 max-w-sm mx-auto">
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="primary-whatsapp"
              size="lg"
              fullWidth
              icon={<MessageCircle className="w-6 h-6 fill-slate-950" />}
            >
              تواصل عبر واتساب فورًا
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};
