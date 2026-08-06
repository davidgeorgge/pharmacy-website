import React from 'react';
import { PageId } from '../../types';
import { CONTACT_DATA } from '../../content';
import { getGeneralWhatsAppUrl } from '../../lib/whatsapp';
import { trackPhoneClick, trackWhatsAppClick, trackGoogleMapsClick } from '../../lib/analytics';
import { ShieldCheck, Phone, MessageCircle, MapPin, Clock, ExternalLink } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t-4 border-[#0A6EBD] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Column 1: Brand Info */}
          <div className="space-y-4 text-right">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#0A6EBD] rounded-lg flex items-center justify-center text-white font-extrabold text-lg">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-white">
                  صيدلية د. مينريت فائق
                </h3>
                <p className="text-xs text-slate-400">"معًا لصحة أفضل"</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              صيدليتك الموثوقة في المحلة الكبرى منذ عام ٢٠٢٠. نقدم استشارات دوائية صادقة، خدمة توصيل سريعة، وتمريض منزلي باحترافية وتفانٍ.
            </p>
            <div className="pt-2">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick({ source: 'footer_brand_button' })}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#1DA851] text-slate-950 font-bold rounded-md text-xs transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4 fill-slate-950" />
                <span>تواصل معنا عبر واتساب</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3 text-right">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-slate-800">
              روابط سريعة
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white text-slate-300 transition-colors cursor-pointer"
                >
                  الرئيسية
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('services')}
                  className="hover:text-white text-slate-300 transition-colors cursor-pointer"
                >
                  خدماتنا الصيدلانية
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('home-nursing')}
                  className="hover:text-white text-slate-300 transition-colors cursor-pointer text-[#25D366] font-semibold"
                >
                  خدمة التمريض المنزلي
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white text-slate-300 transition-colors cursor-pointer"
                >
                  من نحن وقيمنا
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('why-us')}
                  className="hover:text-white text-slate-300 transition-colors cursor-pointer"
                >
                  لماذا تختار صيدليتنا؟
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('faq')}
                  className="hover:text-white text-slate-300 transition-colors cursor-pointer"
                >
                  الأسئلة الشائعة
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-white text-slate-300 transition-colors cursor-pointer"
                >
                  سياسة الخصوصية
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-3 text-right">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-slate-800">
              معلومات التواصل
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0A6EBD] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-300">
                  {CONTACT_DATA.addressAr}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0A6EBD] shrink-0" />
                <a
                  href={`tel:${CONTACT_DATA.phone}`}
                  onClick={() => trackPhoneClick({ source: 'footer_contact_list', phoneNumber: CONTACT_DATA.phone })}
                  className="hover:text-white text-slate-300 transition-colors"
                >
                  الهاتف: <span dir="ltr" className="inline-block">{CONTACT_DATA.displayPhone}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick({ source: 'footer_contact_list' })}
                  className="hover:text-white text-slate-300 transition-colors"
                >
                  واتساب: <span dir="ltr" className="inline-block">{CONTACT_DATA.displayWhatsapp}</span>
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#0A6EBD] shrink-0" />
                <span className="text-slate-300">{CONTACT_DATA.hoursAr}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Location & Map CTA */}
          <div className="space-y-3 text-right">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-slate-800">
              الموقع والخريطة
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              تفضل بزيارتنا بالصيدلية خلف مول إخوان خليل بالعباسي القديم، أو احصل على الاتجاهات مباشرة عبر الخريطة.
            </p>
            <a
              href={CONTACT_DATA.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackGoogleMapsClick({ source: 'footer_maps_button', mapUrl: CONTACT_DATA.mapUrl })}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-md text-xs font-bold border border-slate-700 transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#0A6EBD]" />
              <span>افتح الموقع على خرائط جوجل</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div className="text-center sm:text-right">
            © {new Date().getFullYear()} صيدلية د. مينريت فائق رزق الله. جميع الحقوق محفوظة.
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('privacy')}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              سياسة الخصوصية
            </button>
            <span>•</span>
            <button
              onClick={() => onNavigate('faq')}
              className="hover:text-slate-200 transition-colors cursor-pointer"
            >
              الأسئلة الشائعة
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
