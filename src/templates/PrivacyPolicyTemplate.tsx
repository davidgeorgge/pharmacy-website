import React from 'react';
import { PageId } from '../types';
import { ShieldCheck, Lock } from 'lucide-react';

interface PrivacyPolicyTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const PrivacyPolicyTemplate: React.FC<PrivacyPolicyTemplateProps> = () => {
  return (
    <div className="space-y-8 py-6 text-right max-w-4xl mx-auto">
      <section className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="inline-flex items-center gap-2 bg-[#E6F1FA] text-[#0A6EBD] px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-[#0A6EBD]/20">
          <Lock className="w-4 h-4 text-[#0A6EBD]" />
          <span>سرية وحماية البيانات</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          سياسة الخصوصية وحماية البيانات
        </h1>
        <p className="text-xs text-slate-500">
          آخر تحديث: أغسطس ٢٠٢٦ — صيدلية د. مينريت فائق رزق الله
        </p>
      </section>

      <section className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-xs space-y-6 text-sm text-slate-700 leading-relaxed font-normal">
        <div className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#0A6EBD]" />
            <span>١. مقدمة وتعهد الخصوصية</span>
          </h2>
          <p>
            تلتزم صيدلية د. مينريت فائق رزق الله بالمحلة الكبرى بحماية خصوصية جميع أسرنا وعملائنا الكرام. نوضح من خلال هذه السياسة كيفية جمع واستخدام وحماية البيانات الشخصية والصحية التكميلية التي تزودوننا بها.
          </p>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h2 className="text-base font-bold text-slate-900">
            ٢. البيانات التي نجمعها
          </h2>
          <p>
            عند استخدام نماذج التواصل أو طلب التوصيل أو حجز الأدوية والتمريض المنزلي، نجمع فقط البيانات الضرورية لإتمام طلبك:
          </p>
          <ul className="list-disc list-inside space-y-1 text-xs text-slate-600 pr-2">
            <li>الاسم الكامل ورقم الهاتف لتأكيد الاتصال والطلب.</li>
            <li>عنوان التوصيل بالمحلة الكبرى لإيصال الأدوية.</li>
            <li>أسماء الأدوية أو صور الروشتات لتأكيد التوفر ومراجعة الجرعات.</li>
          </ul>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h2 className="text-base font-bold text-slate-900">
            ٣. كيفية استخدام البيانات
          </h2>
          <p>
            تستخدم جميع البيانات المجمعة حصريًا لأغراض إجابة استفساراتك، تجهيز الروشتات، التوصيل للمنزل، أو تنسيق زيارات التمريض المنزلي. ولا يتم مشاركة أي معلومات مع أي جهة خارجية أو استخدامها في أغراض إعلانية غير مصرح بها.
          </p>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h2 className="text-base font-bold text-slate-900">
            ٤. السرية وأمان المراسلات
          </h2>
          <p>
            تُعامل جميع الروشتات الطبية والتفاصيل الصحية بأعلى درجات السرية المهنية الصيدلانية، وفقًا لأخلاقيات المهنة الصيدلانية.
          </p>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h2 className="text-base font-bold text-slate-900">
            ٥. التواصل والاستفسار
          </h2>
          <p>
            إذا كان لديك أي سؤال بخصوص سياسة الخصوصية، يمكنك التواصل معنا مباشرة عبر واتساب على الرقم الرسمى ٠١٢٨٦٣١٠٠٩٩ أو بالصيدلية.
          </p>
        </div>
      </section>
    </div>
  );
};
