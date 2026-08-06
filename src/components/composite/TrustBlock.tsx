import React from 'react';
import { DIFFERENTIATORS } from '../../content';
import { Award, HeartHandshake, Home, Sparkles, MessageSquare } from 'lucide-react';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Award,
  HeartHandshake,
  Home,
  Sparkles,
  MessageSquare,
};

export const TrustBlock: React.FC = () => {
  return (
    <div className="space-y-8 text-right">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-bold text-[#0A6EBD] bg-[#E6F1FA] px-3 py-1 rounded-full border border-[#0A6EBD]/20">
          لماذا تختار صيدليتنا؟
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          شراكة صحية حقيقية تُبنى على الصدق والخبرة
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          نحن لا نبيع الدواء فقط، بل نقدم استشارة صيدلانية متكاملة ومتابعة دقيقة لك ولأسرتك.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DIFFERENTIATORS.map((diff) => {
          const IconComponent = ICON_MAP[diff.iconName] || Award;
          return (
            <div
              key={diff.id}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs hover:border-[#0A6EBD]/40 hover:shadow-md transition-all space-y-3"
            >
              <div className="w-12 h-12 bg-[#E6F1FA] text-[#0A6EBD] rounded-xl flex items-center justify-center font-bold">
                <IconComponent className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900">
                {diff.titleAr}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {diff.descAr}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
