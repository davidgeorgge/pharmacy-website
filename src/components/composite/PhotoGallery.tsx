import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const PhotoGallery: React.FC = () => {
  const images = [
    {
      url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
      caption: 'استشارات دوائية متخصصة باهتمام وتفانٍ',
      tag: 'استشارة',
    },
    {
      url: 'https://images.unsplash.com/photo-1586015555751-63c3d059e826?auto=format&fit=crop&q=80&w=800',
      caption: 'مقر الصيدلية بخلفية مول إخوان خليل بالعباسي القديم',
      tag: 'مقر الصيدلية',
    },
    {
      url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=800',
      caption: 'أدوات وأجهزة طبية حديثة وموثوقة',
      tag: 'الأدوية والمستلزمات',
    },
    {
      url: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800',
      caption: 'صيادلة وفريق تمريض مدرب لخدمتكم',
      tag: 'فريق العمل',
    },
  ];

  return (
    <div className="space-y-6 text-right">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#0A6EBD]" />
          <h3 className="font-bold text-lg text-slate-900">
            صور حقيقية من مقر وخبرات الصيدلية
          </h3>
        </div>
        <span className="text-xs text-slate-500">المحلة الكبرى</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="group relative rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-100 aspect-4/3"
          >
            <img
              src={img.url}
              alt={img.caption}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-90 p-4 flex flex-col justify-end text-white">
              <span className="text-[10px] font-extrabold uppercase bg-[#0A6EBD] text-white px-2 py-0.5 rounded-full w-fit mb-1">
                {img.tag}
              </span>
              <p className="text-xs font-bold leading-snug">{img.caption}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
