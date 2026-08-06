import React from 'react';
import { PageId } from '../types';
import { CONTACT_DATA } from '../content';
import { Button } from '../components/primitives/Button';
import { RelatedServices } from '../components/composite/RelatedServices';
import { getServiceWhatsAppUrl } from '../lib/whatsapp';
import {
  MessageCircle,
  Phone,
  HeartPulse,
  CheckCircle2,
  ShieldCheck,
  UserCheck,
  Clock,
  Home,
  Syringe,
  Activity,
} from 'lucide-react';

interface HomeNursingTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const HomeNursingTemplate: React.FC<HomeNursingTemplateProps> = ({ onNavigate }) => {
  const whatsappUrl = getServiceWhatsAppUrl(
    'التمريض المنزلي',
    'مرحبًا، أرغب في طلب زيارة تمريض منزلي (قياس ضغط / حقن).'
  );

  return (
    <div className="space-y-12 py-6 text-right">
      {/* Hero */}
      <section className="bg-gradient-to-br from-white via-slate-50 to-[#E6F1FA] p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <div className="inline-flex items-center gap-2 bg-[#E6F1FA] text-[#0A6EBD] px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-[#0A6EBD]/20">
          <HeartPulse className="w-4 h-4 text-[#0A6EBD]" />
          <span>خدمة تمريض منزلي متخصصة</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
          رعاية تمريضية موثوقة تصل إلى باب منزلك في المحلة الكبرى
        </h1>

        <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
          قياس ضغط الدم وتقديم الحقن الطبية بمهارة وأمان في منزلكم، على يد فريق صيدلي وتمريضي مدرب ومراعي لأعلى معايير النظافة وراحة كبار السن والمرضى.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial"
          >
            <Button
              variant="primary-whatsapp"
              size="lg"
              icon={<MessageCircle className="w-6 h-6 fill-slate-950" />}
            >
              اطلب زيارة تمريض منزلي عبر واتساب الآن
            </Button>
          </a>

          <a href={`tel:${CONTACT_DATA.phone}`} className="sm:w-auto">
            <Button
              variant="secondary"
              size="lg"
              icon={<Phone className="w-5 h-5 text-[#0A6EBD]" />}
            >
              اتصل بنا: <span dir="ltr" className="inline-block">{CONTACT_DATA.displayPhone}</span>
            </Button>
          </a>
        </div>
      </section>

      {/* HOW IT WORKS (3 STEPS BLOCK) */}
      <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <div className="border-b border-slate-100 pb-3">
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            خطوات بسيطة وسريعة
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
            كيف تعمل خدمة التمريض المنزلي؟
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-3 relative">
            <div className="w-10 h-10 bg-[#0A6EBD] text-white rounded-full flex items-center justify-center font-extrabold text-lg">
              ١
            </div>
            <h3 className="font-bold text-base text-slate-900">
              تواصل معنا عبر واتساب
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              راسلنا واذكر الخدمة المطلوبة (قياس ضغط، حقنة عضل/وريد) والعنوان بالمحلة الكبرى.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-3 relative">
            <div className="w-10 h-10 bg-[#0A6EBD] text-white rounded-full flex items-center justify-center font-extrabold text-lg">
              ٢
            </div>
            <h3 className="font-bold text-base text-slate-900">
              تأكيد الموعد والتفاصيل
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              يقوم الصيدلي بتأكيد توفر الخدمة والتنسيق الفوري لميعاد الزيارة المناسب لكم.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-3 relative">
            <div className="w-10 h-10 bg-[#0A6EBD] text-white rounded-full flex items-center justify-center font-extrabold text-lg">
              ٣
            </div>
            <h3 className="font-bold text-base text-slate-900">
              وصول الفريق للمنزل
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              يصلكم أخصائي التمريض في الوقت المحدد تمامًا لتقديم الخدمة بكل أمان وراحة.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-4">
          <div className="flex items-center gap-3 border-b pb-3">
            <Activity className="w-6 h-6 text-[#0A6EBD]" />
            <h3 className="font-extrabold text-lg text-slate-900">
              قياس ومتابعة ضغط الدم
            </h3>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>قياس دقيق لضغط الدم باستخدام أجهزة معايرة حديثة.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>تسجيل القراءات في كارت متابعة دوري للمريض.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>ارئشادات غذائية ودوائية مبسطة بحسب القراءة.</span>
            </li>
          </ul>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 space-y-4">
          <div className="flex items-center gap-3 border-b pb-3">
            <Syringe className="w-6 h-6 text-[#0A6EBD]" />
            <h3 className="font-extrabold text-lg text-slate-900">
              خدمات الحقن الطبية
            </h3>
          </div>
          <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>إعطاء الحقن العضلية والجلدية والوريدية وفق الروشتة.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>الالتزام التام بالتعقيم وأدوات استخدام المرة الواحدة.</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>اختبارات الحساسية المسبقة لأدوية المضادات الحيوية.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* WHY CHOOSE US FOR NURSING */}
      <section className="bg-slate-900 text-white p-8 sm:p-12 rounded-2xl space-y-6">
        <h2 className="text-2xl font-extrabold text-white text-center">
          لماذا يثق أهالي المحلة في التمريض المنزلي لدينا؟
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-right">
          <div className="space-y-2 bg-slate-800 p-5 rounded-xl border border-slate-700">
            <UserCheck className="w-6 h-6 text-emerald-400" />
            <h4 className="font-bold text-sm text-white">فريق صيدلي ومدرب</h4>
            <p className="text-xs text-slate-300">أخصائيون مؤهلون بخبرة وكفاءة عالية.</p>
          </div>
          <div className="space-y-2 bg-slate-800 p-5 rounded-xl border border-slate-700">
            <Home className="w-6 h-6 text-emerald-400" />
            <h4 className="font-bold text-sm text-white">راحة وخصوصية تامة</h4>
            <p className="text-xs text-slate-300">تجنب مشقة الخروج وكبار السن في منزلهم.</p>
          </div>
          <div className="space-y-2 bg-slate-800 p-5 rounded-xl border border-slate-700">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <h4 className="font-bold text-sm text-white">تعقيم وأمان 100%</h4>
            <p className="text-xs text-slate-300">أدوات معقمة ومغلفة تفتح أمام المريض.</p>
          </div>
          <div className="space-y-2 bg-slate-800 p-5 rounded-xl border border-slate-700">
            <Clock className="w-6 h-6 text-emerald-400" />
            <h4 className="font-bold text-sm text-white">مواعيد منضبطة</h4>
            <p className="text-xs text-slate-300">التزام تام بالميعاد المتفق عليه عبر واتساب.</p>
          </div>
        </div>

        <div className="pt-4 text-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex"
          >
            <Button
              variant="primary-whatsapp"
              size="lg"
              icon={<MessageCircle className="w-5 h-5 fill-slate-950" />}
            >
              احجز موعد الزيارة الآن عبر واتساب
            </Button>
          </a>
        </div>
      </section>

      {/* Related Services */}
      <RelatedServices
        currentServiceSlug="home-nursing"
        onSelectService={(slug) => onNavigate('service-detail', slug)}
        onNavigate={onNavigate}
      />
    </div>
  );
};
