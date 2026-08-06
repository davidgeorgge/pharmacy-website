import React from 'react';
import { PageId } from '../types';
import { FAQ_ITEMS } from '../content';
import { Accordion } from '../components/composite/Accordion';
import { Button } from '../components/primitives/Button';
import { getGeneralWhatsAppUrl } from '../lib/whatsapp';
import { HelpCircle, MessageCircle, ShieldCheck } from 'lucide-react';

interface FAQTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const FAQTemplate: React.FC<FAQTemplateProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-10 py-6 text-right">
      {/* Title */}
      <section className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#E6F1FA] text-[#0A6EBD] px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-[#0A6EBD]/20">
          <HelpCircle className="w-4 h-4 text-[#0A6EBD]" />
          <span>إجابات وشروحات فورية</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          الأسئلة الشائعة والإرشادات الصيدلانية
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          إجابات سريعة وشاملة على أكثر الاستفسارات شيوعًا حول خدماتنا، التوصيل، التمريض المنزلي، وحجز الأدوية.
        </p>
      </section>

      {/* Accordion Component with 25 Questions */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
        <Accordion items={FAQ_ITEMS} />
      </section>

      {/* Bottom Conversion CTA */}
      <section className="bg-[#E6F1FA] p-8 sm:p-10 rounded-2xl border border-[#0A6EBD]/30 text-center space-y-4">
        <div className="max-w-xl mx-auto space-y-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            لم تجد إجابتك أو تريد استشارة مخصصة؟
          </h2>
          <p className="text-xs sm:text-sm text-slate-700">
            فريق الصيدلية جاهز للإجابة على كافة استفساراتك فورًا عبر واتساب.
          </p>
        </div>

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
              icon={<MessageCircle className="w-5 h-5 fill-slate-950" />}
            >
              تواصل مع الصيدلي عبر واتساب الآن
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};
