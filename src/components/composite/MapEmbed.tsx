import React from 'react';
import { CONTACT_DATA } from '../../content';
import { trackGoogleMapsClick } from '../../lib/analytics';
import { MapPin, Navigation, ExternalLink } from 'lucide-react';

export const MapEmbed: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs text-right">
      <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#0A6EBD]" />
          <h4 className="font-bold text-sm">موقع الصيدلية بالمحلة الكبرى</h4>
        </div>
        <a
          href={CONTACT_DATA.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGoogleMapsClick({ source: 'map_embed_top_link', mapUrl: CONTACT_DATA.mapUrl })}
          className="text-xs text-emerald-400 font-bold hover:underline flex items-center gap-1"
        >
          <span>اتجاهات الخريطة</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Map iframe container with responsive aspect ratio */}
      <div className="relative w-full h-72 sm:h-80 bg-slate-100">
        <iframe
          title="موقع صيدلية د. مينريت فائق رزق الله"
          src="https://maps.google.com/maps?q=%D8%AE%D9%84%D9%81+%D9%85%D9%88%D9%84+%D8%A5%D8%AE%D9%88%D8%A7%D9%86+%D8%AE%D9%84%D9%8A%D9%84+%D8%8C+%D8%B4%D8%A7%D8%B1%D8%B9+%D8%A7%D9%84%D8%B9%D8%A8%D8%A7%D8%B3%D9%8A+%D8%A7%D9%84%D9%82%D8%AF%D9%8A%D9%85+%D8%8C+%D8%A7%D9%84%D9%85%D8%AD%D9%84%D8%A9+%D8%A7%D9%84%D9%83%D8%A8%D8%B1%D9%89&t=&z=15&ie=UTF8&iwloc=&output=embed"
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
        ></iframe>
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="text-slate-700 font-medium leading-tight">
          📌 {CONTACT_DATA.addressAr}
        </div>
        <a
          href={CONTACT_DATA.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackGoogleMapsClick({ source: 'map_embed_button', mapUrl: CONTACT_DATA.mapUrl })}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0A6EBD] hover:bg-[#08588F] text-white font-bold rounded-md transition-colors shrink-0"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>احصل على الاتجاهات</span>
        </a>
      </div>
    </div>
  );
};
