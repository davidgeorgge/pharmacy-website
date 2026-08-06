import React from 'react';
import { PageId } from '../types';
import { CORE_SERVICES, CONTACT_DATA } from '../content';
import { ServiceCard } from '../components/composite/ServiceCard';
import { TrustBlock } from '../components/composite/TrustBlock';
import { WorkingHoursStrip } from '../components/composite/WorkingHoursStrip';
import { PhotoGallery } from '../components/composite/PhotoGallery';
import { Testimonials } from '../components/composite/Testimonials';
import { Button } from '../components/primitives/Button';
import { getGeneralWhatsAppUrl } from '../lib/whatsapp';
import {
  MessageCircle,
  Phone,
  Navigation,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  Clock,
  MapPin,
  HeartPulse,
} from 'lucide-react';

interface HomepageTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const HomepageTemplate: React.FC<HomepageTemplateProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-16 py-6 text-right">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-b from-white via-slate-50 to-[#E6F1FA]/30 border-b border-slate-200 pt-8 pb-12 sm:pb-16 rounded-2xl p-6 sm:p-10 shadow-xs">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Hero Content (Start side in RTL: Right side) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#E6F1FA] text-[#0A6EBD] px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-[#0A6EBD]/20">
              <ShieldCheck className="w-4 h-4 text-[#0A6EBD]" />
              <span>صيدليتك الموثوقة في المحلة الكبرى منذ عام ٢٠٢٠</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight">
              معًا لصحة أفضل لك ولعائلتك
            </h1>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal max-w-2xl">
              استشارات دوائية موثوقة من صيادلة متمرسين، خدمة توصيل سريعة، وتمريض منزلي بالحقن وقياس الضغط — كل ذلك في مكان واحد وبأعلى درجات الأمان والاهتمام.
            </p>

            {/* Primary Conversion CTAs */}
            <div className="pt-2 space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-initial"
                >
                  <Button
                    variant="primary-whatsapp"
                    size="lg"
                    fullWidth
                    icon={<MessageCircle className="w-6 h-6 fill-slate-950" />}
                    className="text-base sm:text-lg shadow-md"
                  >
                    تواصل معنا عبر واتساب الآن
                  </Button>
                </a>

                <a href={`tel:${CONTACT_DATA.phone}`} className="sm:w-auto">
                  <Button
                    variant="secondary"
                    size="lg"
                    icon={<Phone className="w-5 h-5 text-[#0A6EBD]" />}
                  >
                    اتصل بنا مباشرة
                  </Button>
                </a>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 pt-1">
                <Navigation className="w-3.5 h-3.5 text-[#0A6EBD]" />
                <span>{CONTACT_DATA.addressAr}</span>
              </div>
            </div>

            {/* Hero Quick Badge Strip */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-200/80 text-xs">
              <div className="flex items-center gap-2 text-slate-800 font-bold bg-white p-2.5 rounded-lg border border-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>استشارة صيدلانية صادقة</span>
              </div>
              <div className="flex items-center gap-2 text-slate-800 font-bold bg-white p-2.5 rounded-lg border border-slate-200">
                <Clock className="w-4 h-4 text-[#0A6EBD]" />
                <span>متاحون حتى منتصف الليل</span>
              </div>
              <div className="col-span-2 sm:col-span-1 flex items-center gap-2 text-slate-800 font-bold bg-white p-2.5 rounded-lg border border-slate-200">
                <HeartPulse className="w-4 h-4 text-purple-600" />
                <span>تمريض منزلي متخصص</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Image Panel (End side in RTL: Left side) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border-2 border-slate-900/10 shadow-xl bg-slate-900 group">
              <img
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800"
                alt="صيدلية د. مينريت فائق رزق الله"
                className="w-full h-80 sm:h-96 object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent p-6 flex flex-col justify-end text-white">
                <span className="bg-[#0A6EBD] text-white text-[11px] font-extrabold px-3 py-1 rounded-full w-fit mb-2">
                  الصيدلية من الداخل
                </span>
                <h3 className="font-extrabold text-lg text-white">
                  رعاية صيدلانية فائقة واهتمام شخصي بكل حالة
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  زورونا في مقر الصيدلية خلف مول إخوان خليل بالعباسي القديم.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WORKING HOURS STRIP */}
      <section className="max-w-7xl mx-auto px-2">
        <WorkingHoursStrip />
      </section>

      {/* CORE SERVICES SNAPSHOT GRID (8 Core Services Equal Weight) */}
      <section className="max-w-7xl mx-auto px-2 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <span className="text-xs font-extrabold text-[#0A6EBD] bg-[#E6F1FA] px-3 py-1 rounded-full border border-[#0A6EBD]/20">
              خدماتنا الصيدلانية
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-2">
              كيف يمكننا مساعدتك اليوم؟
            </h2>
          </div>

          <button
            onClick={() => onNavigate('services')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0A6EBD] hover:text-[#08588F] cursor-pointer"
          >
            <span>عرض جميع الخدمات والتفاصيل</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_SERVICES.slice(0, 8).map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onSelectService={(slug) => onNavigate('service-detail', slug)}
            />
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US / TRUST BLOCK */}
      <section className="max-w-7xl mx-auto px-2 bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs">
        <TrustBlock />
      </section>

      {/* REAL PHOTOGRAPHY GALLERY */}
      <section className="max-w-7xl mx-auto px-2">
        <PhotoGallery />
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-2">
        <Testimonials />
      </section>

      {/* ABOUT SNAPSHOT TEASER */}
      <section className="max-w-7xl mx-auto px-2 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-8 sm:p-12 shadow-lg">
        <div className="max-w-3xl space-y-4 text-right">
          <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-500/30">
            عن الصيدلية
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            خمس سنوات من الرعاية الموثوقة لأهالي المحلة الكبرى
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            تأسست صيدلية د. مينريت فائق رزق الله في عام ٢٠٢٠ بهدف تقديم رعاية صيدلانية يمكن للأسر في المحلة الكبرى الوثوق بها. نعمل يوميًا لنكون شريكًا صحيًا لكل عميل يدخل من بابنا أو يراسلنا عبر واتساب.
          </p>
          <div className="pt-2">
            <Button
              variant="primary-blue"
              onClick={() => onNavigate('about')}
              icon={<ArrowLeft className="w-4 h-4" />}
            >
              تعرف علينا وعلى قيمنا أكثر
            </Button>
          </div>
        </div>
      </section>

      {/* FINAL CONVERSION BANNER */}
      <section className="max-w-7xl mx-auto px-2 bg-[#0A6EBD] text-white rounded-2xl p-8 sm:p-12 text-center space-y-6 shadow-xl">
        <div className="max-w-2xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            هل تحتاج مساعدة أو استفسارًا صيدلانيًا الآن؟
          </h2>
          <p className="text-sm sm:text-base text-sky-100 font-normal">
            فريق الصيدلية جاهز للرد على جميع استفساراتك حول الأدوية والتوصيل والتمريض المنزلي خلال دقائق عبر واتساب.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto pt-2">
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <Button
              variant="primary-whatsapp"
              size="lg"
              fullWidth
              icon={<MessageCircle className="w-6 h-6 fill-slate-950" />}
            >
              راسلنا الآن عبر واتساب
            </Button>
          </a>

          <a href={`tel:${CONTACT_DATA.phone}`} className="w-full">
            <Button
              variant="secondary"
              size="lg"
              fullWidth
              className="bg-white text-[#0A6EBD] hover:bg-slate-100 border-white"
              icon={<Phone className="w-5 h-5 text-[#0A6EBD]" />}
            >
              اتصال هاتفي: <span dir="ltr" className="inline-block">{CONTACT_DATA.displayPhone}</span>
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};
