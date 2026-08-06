import React from 'react';
import { PageId } from '../types';
import { CONTACT_DATA, TEAM_MEMBERS } from '../content';
import { Button } from '../components/primitives/Button';
import { PhotoGallery } from '../components/composite/PhotoGallery';
import { getGeneralWhatsAppUrl } from '../lib/whatsapp';
import { ShieldCheck, Heart, Award, Users, MessageCircle, Phone } from 'lucide-react';

interface AboutTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const AboutTemplate: React.FC<AboutTemplateProps> = ({ onNavigate }) => {
  const values = [
    {
      title: 'الصدق أولاً',
      desc: 'لا ننصحك بما لا تحتاجه، ونقدم المشورة الصادقة قبل كل شيء.',
      icon: ShieldCheck,
    },
    {
      title: 'الاهتمام الحقيقي',
      desc: 'كل عميل يزورنا أو يراسلنا هو جزء من عائلتنا ونحرص على راحته.',
      icon: Heart,
    },
    {
      title: 'الاحترافية والخبرة',
      desc: 'خبرة صيدلانية متخصصة تدعم كل دواء ونصيحة نقدمها لك.',
      icon: Award,
    },
    {
      title: 'سهولة الوصول',
      desc: 'نحن قريبون منك دائمًا، سواء بالزيارة أو بالهاتف أو عبر واتساب.',
      icon: Users,
    },
  ];

  return (
    <div className="space-y-12 py-6 text-right">
      {/* Photo-Led Hero Section */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Text Content */}
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-4 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-[#E6F1FA] text-[#0A6EBD] px-3.5 py-1.5 rounded-full text-xs font-extrabold w-fit border border-[#0A6EBD]/20">
              <ShieldCheck className="w-4 h-4 text-[#0A6EBD]" />
              <span>عن الصيدلية وقيمنا</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
              صيدلية د. مينريت فائق رزق الله — رعاية صحية تثق بها في المحلة الكبرى
            </h1>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              تأسست صيدلية د. مينريت فائق رزق الله في عام ٢٠٢٠ بهدف واحد: تقديم رعاية صيدلانية يمكن للأسر في المحلة الكبرى الوثوق بها. نعمل يوميًا لنكون أكثر من مجرد صيدلية — نسعى لأن نكون شريكًا صحيًا حقيقيًا لكل عميل يدخل من بابنا أو يراسلنا.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="primary-whatsapp"
                  icon={<MessageCircle className="w-5 h-5 fill-slate-950" />}
                >
                  تواصل مع الصيدلي عبر واتساب
                </Button>
              </a>
              <Button variant="secondary" onClick={() => onNavigate('contact')}>
                موقع الصيدلية وطرق الاتصال
              </Button>
            </div>
          </div>

          {/* Photo Side */}
          <div className="lg:col-span-5 bg-slate-100 min-h-[320px] relative">
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800"
              alt="د. مينريت فائق رزق الله"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-6 flex flex-col justify-end text-white">
              <h3 className="font-extrabold text-base">د. مينريت فائق رزق الله</h3>
              <p className="text-xs text-slate-300">الصيدلي المسؤول ومؤسس الصيدلية</p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            القيم التي تحكم عملنا يوميًا
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            نلتزم بالمبادئ التي تجعل من تجربتك العلاجية تجربة مريحة وآمنة.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, idx) => {
            const IconComp = v.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-3 text-right hover:border-[#0A6EBD]/40 transition-colors"
              >
                <div className="w-12 h-12 bg-[#E6F1FA] text-[#0A6EBD] rounded-xl flex items-center justify-center">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-base text-slate-900">{v.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* TEAM & INTERIOR GALLERY SECTION */}
      <section className="space-y-6 bg-slate-50 p-8 rounded-2xl border border-slate-200">
        <div className="border-b border-slate-200 pb-3">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            فريق العمل ومقر الصيدلية
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            صيادلة وفريق تمريض مدرب ومستعد لخدمتك ورعايتك.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {TEAM_MEMBERS.map((m) => (
            <div
              key={m.id}
              className="bg-white rounded-xl overflow-hidden border border-slate-200 flex flex-col sm:flex-row items-center"
            >
              <img
                src={m.image}
                alt={m.nameAr}
                className="w-full sm:w-44 h-48 object-cover shrink-0"
              />
              <div className="p-6 space-y-2 text-right">
                <span className="text-[10px] font-extrabold bg-[#E6F1FA] text-[#0A6EBD] px-2.5 py-1 rounded-full border border-[#0A6EBD]/20">
                  {m.roleAr}
                </span>
                <h3 className="font-extrabold text-base text-slate-900 mt-1">
                  {m.nameAr}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  خبرة صيدلانية متخصصة والتزام تام بمصلحة العميل وصحته أولاً.
                </p>
              </div>
            </div>
          ))}
        </div>

        <PhotoGallery />
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#0A6EBD] text-white p-8 sm:p-10 rounded-2xl text-center space-y-4 shadow-md">
        <h2 className="text-xl sm:text-2xl font-extrabold text-white">
          نحن هنا دائمًا للإجابة على جميع استفساراتك الطبية
        </h2>
        <p className="text-xs sm:text-sm text-sky-100 max-w-xl mx-auto">
          تواصل معنا عبر واتساب أو الهواتف الرسمية في أي وقت خلال ساعات العمل الرسمية.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto">
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <Button variant="primary-whatsapp" fullWidth icon={<MessageCircle className="w-5 h-5 fill-slate-950" />}>
              تواصل عبر واتساب
            </Button>
          </a>
          <a href={`tel:${CONTACT_DATA.phone}`} className="w-full">
            <Button variant="secondary" fullWidth className="bg-white text-[#0A6EBD] hover:bg-slate-100" icon={<Phone className="w-4 h-4 text-[#0A6EBD]" />}>
              اتصل بنا: <span dir="ltr" className="inline-block">{CONTACT_DATA.displayPhone}</span>
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
};
