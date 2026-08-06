import React from 'react';
import { CONTACT_DATA, WORKING_HOURS_DATA } from '../../content';
import { Clock, CheckCircle2 } from 'lucide-react';

export const WorkingHoursStrip: React.FC = () => {
  return (
    <div className="bg-[#E6F1FA] border border-[#0A6EBD]/30 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-right">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#0A6EBD] text-white rounded-lg flex items-center justify-center shrink-0">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">
            <span>ساعات العمل الرسمية</span>
            <span className="inline-flex items-center gap-1 text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full text-[10px] font-extrabold">
              <CheckCircle2 className="w-3 h-3" />
              {WORKING_HOURS_DATA.holidaysAr}
            </span>
          </div>
          <p className="text-sm sm:text-base font-extrabold text-slate-900">
            {WORKING_HOURS_DATA.dailyHoursAr}
          </p>
        </div>
      </div>

      <div className="text-xs text-slate-600 bg-white/80 px-4 py-2 rounded-md border border-slate-200">
        📍 {CONTACT_DATA.addressAr}
      </div>
    </div>
  );
};
