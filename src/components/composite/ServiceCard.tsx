import React from 'react';
import { ServiceItem } from '../../types';
import { Card } from '../primitives/Card';
import { getServiceWhatsAppUrl } from '../../lib/whatsapp';
import {
  Stethoscope,
  FileText,
  BookmarkCheck,
  Search,
  Truck,
  HeartPulse,
  Activity,
  Syringe,
  Sparkles,
  Pill,
  Baby,
  ShieldCheck,
  Milk,
  MessageCircle,
  ArrowLeft,
} from 'lucide-react';

interface ServiceCardProps {
  service: ServiceItem;
  onSelectService: (serviceSlug: string) => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Stethoscope,
  FileText,
  BookmarkCheck,
  Search,
  Truck,
  HeartPulse,
  Activity,
  Syringe,
  Sparkles,
  Pill,
  Baby,
  ShieldCheck,
  Milk,
};

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  onSelectService,
}) => {
  const IconComponent = ICON_MAP[service.iconName] || Stethoscope;
  const whatsappUrl = getServiceWhatsAppUrl(service.titleAr, service.whatsappMessageAr);

  return (
    <Card hoverEffect className="flex flex-col justify-between h-full group text-right">
      <div className="space-y-4">
        {/* Icon Header */}
        <div className="w-14 h-14 bg-[#E6F1FA] text-[#0A6EBD] group-hover:bg-[#0A6EBD] group-hover:text-white transition-colors rounded-xl flex items-center justify-center font-bold">
          <IconComponent className="w-7 h-7" />
        </div>

        {/* Title & Short Description */}
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#0A6EBD] transition-colors leading-snug">
            {service.titleAr}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            {service.shortDescAr}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
        <button
          onClick={() => onSelectService(service.slug)}
          className="text-xs font-bold text-[#0A6EBD] hover:text-[#08588F] flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer"
        >
          <span>التفاصيل</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#25D366]/10 hover:bg-[#25D366] text-slate-950 hover:text-slate-950 font-bold text-xs rounded-md transition-colors"
          title="تواصل مباشر عبر واتساب"
        >
          <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
          <span>{service.ctaTextAr}</span>
        </a>
      </div>
    </Card>
  );
};
