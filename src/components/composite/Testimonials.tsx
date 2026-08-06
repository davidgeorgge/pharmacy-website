import React from 'react';
import { Testimonial } from '../../types';
import { TESTIMONIALS } from '../../content/testimonials';
import { Star, Quote, CheckCircle2, HeartHandshake } from 'lucide-react';

interface TestimonialsProps {
  testimonials?: Testimonial[];
  title?: string;
  subtitle?: string;
  className?: string;
}

export const Testimonials: React.FC<TestimonialsProps> = ({
  testimonials = TESTIMONIALS,
  title = 'آراء وانطباعات أهالي المحلة الكبرى',
  subtitle = 'ثقة أهلنا ورضاهم عن خدمات صيدلية د. مينريت فائق رزق الله هي أسمى غاياتنا',
  className = '',
}) => {
  // If there are no testimonials, hide section completely
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section className={`space-y-8 ${className}`}>
      {/* Header */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-[#E6F1FA] text-[#0A6EBD] px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-[#0A6EBD]/20">
          <HeartHandshake className="w-4 h-4 text-[#0A6EBD]" />
          <span>تجارب حقيقية ونعتز بها</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-[#0A6EBD]/40 transition-all"
          >
            <div className="space-y-3">
              {/* Top Row: Stars + Tag */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < t.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>

                {t.serviceTagAr && (
                  <span className="text-[10px] font-extrabold bg-[#E6F1FA] text-[#0A6EBD] px-2.5 py-1 rounded-full border border-[#0A6EBD]/20">
                    {t.serviceTagAr}
                  </span>
                )}
              </div>

              {/* Comment Content */}
              <div className="relative pt-1">
                <Quote className="w-6 h-6 text-slate-200 absolute -top-1 -right-2 rotate-180 -z-0" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed relative z-10 font-normal pr-2">
                  "{t.commentAr}"
                </p>
              </div>
            </div>

            {/* Author Footer */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#0A6EBD] text-white font-extrabold flex items-center justify-center text-sm shadow-xs shrink-0">
                  {t.authorAr.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-slate-900 flex items-center gap-1">
                    <span>{t.authorAr}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" title="عميل مؤكد" />
                  </div>
                  <div className="text-[11px] text-slate-500 font-medium">
                    {t.roleOrLocationAr}
                  </div>
                </div>
              </div>

              {t.dateAr && (
                <span className="text-[10px] text-slate-400 font-medium shrink-0">
                  {t.dateAr}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
