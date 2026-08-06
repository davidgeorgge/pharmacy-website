import React from 'react';
import { PageId } from '../types';
import { CONTACT_DATA } from '../content';
import { GeneralContactForm } from '../components/forms/GeneralContactForm';
import { MapEmbed } from '../components/composite/MapEmbed';
import { WorkingHoursStrip } from '../components/composite/WorkingHoursStrip';
import { Button } from '../components/primitives/Button';
import { getGeneralWhatsAppUrl } from '../lib/whatsapp';
import { Phone, MessageCircle, MapPin, Clock, ShieldCheck, Navigation } from 'lucide-react';

interface ContactTemplateProps {
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const ContactTemplate: React.FC<ContactTemplateProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-12 py-6 text-right">
      {/* Title */}
      <section className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="inline-flex items-center gap-2 bg-[#E6F1FA] text-[#0A6EBD] px-3.5 py-1.5 rounded-full text-xs font-extrabold border border-[#0A6EBD]/20">
          <ShieldCheck className="w-4 h-4 text-[#0A6EBD]" />
          <span>طرق التواصل والموقع الرسمية</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          تواصل مع صيدلية د. مينريت فائق رزق الله
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          عبر واتساب، الهاتف، أو زيارة صيدليتنا بالعباسي القديم خلف مول إخوان خليل بالمحلة الكبرى — نحن في خدمتكم طوال ساعات العمل.
        </p>
      </section>

      {/* EQUAL WEIGHT SIDE-BY-SIDE BLOCK (Map + Contact Channels) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Contact Channels Card */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-6">
          <div className="space-y-6">
            <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-100 pb-3">
              وسائل الاتصال المباشرة
            </h2>

            <div className="space-y-4">
              {/* WhatsApp Item */}
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider">
                    الرد الفوري وطلب الأدوية
                  </span>
                  <div className="font-extrabold text-base text-slate-900 dir-ltr text-right" dir="ltr">
                    {CONTACT_DATA.displayWhatsapp}
                  </div>
                  <p className="text-xs text-slate-600">
                    أفضل وأسرع طريقة لإرسال الروشتات والاستفسار.
                  </p>
                </div>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0"
                >
                  <Button variant="primary-whatsapp" size="sm" icon={<MessageCircle className="w-4 h-4 fill-slate-950" />}>
                    محادثة واتساب
                  </Button>
                </a>
              </div>

              {/* Phone Item */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-extrabold text-[#0A6EBD] uppercase tracking-wider">
                    الهاتف الأرضي للصيدلية
                  </span>
                  <div className="font-extrabold text-base text-slate-900 dir-ltr text-right" dir="ltr">
                    {CONTACT_DATA.displayPhone}
                  </div>
                  <p className="text-xs text-slate-600">
                    اتصال مباشر خلال ساعات العمل الرسمية.
                  </p>
                </div>
                <a href={`tel:${CONTACT_DATA.phone}`} className="shrink-0">
                  <Button variant="secondary" size="sm" icon={<Phone className="w-4 h-4 text-[#0A6EBD]" />}>
                    اتصل الآن
                  </Button>
                </a>
              </div>

              {/* Address Item */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1 text-xs">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#0A6EBD]" />
                  <span>عنوان الصيدلية بالمحلة الكبرى</span>
                </div>
                <p className="text-slate-700 leading-relaxed font-semibold">
                  {CONTACT_DATA.addressAr}
                </p>
              </div>

              {/* Hours Item */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1 text-xs">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#0A6EBD]" />
                  <span>ساعات العمل اليومية</span>
                </div>
                <p className="text-slate-700 font-semibold">
                  {CONTACT_DATA.hoursAr}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={CONTACT_DATA.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-block"
            >
              <Button variant="primary-blue" fullWidth icon={<Navigation className="w-4 h-4" />}>
                افتح اتجاهات الخريطة على خرائط جوجل
              </Button>
            </a>
          </div>
        </div>

        {/* Embedded Map Card */}
        <MapEmbed />
      </section>

      {/* WORKING HOURS STRIP */}
      <WorkingHoursStrip />

      {/* GENERAL CONTACT FORM */}
      <section className="space-y-4">
        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider text-center">
          ── أو ارسل رسالتك واستفسارك عبر النموذج أدناه ──
        </div>
        <GeneralContactForm />
      </section>
    </div>
  );
};
