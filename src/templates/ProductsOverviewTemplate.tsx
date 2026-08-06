import React from 'react';
import { PageId } from '../types';
import { ADDITIONAL_SERVICES } from '../content';
import { Button } from '../components/primitives/Button';
import { getServiceWhatsAppUrl } from '../lib/whatsapp';
import { MessageCircle, ShoppingBag, ShieldCheck, ArrowLeft } from 'lucide-react';

interface ProductsOverviewTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const ProductsOverviewTemplate: React.FC<ProductsOverviewTemplateProps> = ({
  onNavigate,
}) => {
  return (
    <div className="space-y-10 py-6 text-right">
      <section className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#E6F1FA] text-[#0A6EBD] px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-[#0A6EBD]/20">
          <ShoppingBag className="w-4 h-4 text-[#0A6EBD]" />
          <span>قسم المستلزمات الطبية والمنتجات</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          المنتجات والمستلزمات الطبية ورعاية الأسرة
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          تشكيلة مفحوصة وموثوقة من مستحضرات التجميل، الفيتامينات، حفاضات وألبان الأطفال والأجهزة الطبية المنزلية عند الطلب.
        </p>
      </section>

      {/* Products Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ADDITIONAL_SERVICES.map((prod) => {
          const waUrl = getServiceWhatsAppUrl(prod.titleAr, prod.whatsappMessageAr);
          return (
            <div
              key={prod.id}
              className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 hover:border-[#0A6EBD]/40 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className="text-[10px] font-extrabold bg-[#E6F1FA] text-[#0A6EBD] px-3 py-1 rounded-full border border-[#0A6EBD]/20">
                  منتج معتمد
                </span>
                <h3 className="text-lg font-bold text-slate-900">{prod.titleAr}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {prod.fullDescAr}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button
                    variant="primary-whatsapp"
                    size="sm"
                    fullWidth
                    icon={<MessageCircle className="w-4 h-4 fill-slate-950" />}
                  >
                    {prod.ctaTextAr}
                  </Button>
                </a>
                <button
                  onClick={() => onNavigate('service-detail', prod.slug)}
                  className="text-xs font-bold text-[#0A6EBD] hover:underline flex items-center justify-center gap-1 py-1 cursor-pointer"
                >
                  <span>اقرأ التفاصيل</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};
