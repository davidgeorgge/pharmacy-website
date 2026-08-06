import React, { useState } from 'react';
import { PageId } from '../../types';
import { CONTACT_DATA } from '../../content';
import { getGeneralWhatsAppUrl } from '../../lib/whatsapp';
import { trackPhoneClick, trackWhatsAppClick } from '../../lib/analytics';
import { Button } from '../primitives/Button';
import { Phone, MessageCircle, Menu, X, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, serviceSlug?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageId; labelAr: string; labelEn: string }[] = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'services', labelAr: 'خدماتنا', labelEn: 'Services' },
    { id: 'about', labelAr: 'من نحن', labelEn: 'About Us' },
    { id: 'why-us', labelAr: 'لماذا نحن', labelEn: 'Why Choose Us' },
    { id: 'contact', labelAr: 'تواصل معنا', labelEn: 'Contact' },
  ];

  const handleNavClick = (pageId: PageId) => {
    onNavigate(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top Status Bar (Geometric Balance Detail) */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 sm:px-8 flex items-center justify-between font-sans">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            متاحون الآن لمساعدتكم
          </span>
          <span className="hidden md:inline text-slate-400">|</span>
          <span className="hidden md:inline text-slate-300">
            ساعات العمل: {CONTACT_DATA.hoursAr}
          </span>
        </div>
        <div className="flex items-center gap-4 text-[11px] font-mono">
          <span className="hidden sm:inline text-slate-400">المحلة الكبرى</span>
          <a
            href={`tel:${CONTACT_DATA.phone}`}
            onClick={() => trackPhoneClick({ source: 'header_top_bar', phoneNumber: CONTACT_DATA.phone })}
            className="text-slate-200 hover:text-white transition-colors flex items-center gap-1"
          >
            <Phone className="w-3 h-3 text-[#0A6EBD]" />
            <span dir="ltr" className="inline-block">{CONTACT_DATA.displayPhone}</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 text-right focus:outline-none group text-slate-900 cursor-pointer"
        >
          <div className="w-11 h-11 bg-[#0A6EBD] rounded-lg flex items-center justify-center text-white font-extrabold text-xl shadow-md group-hover:bg-[#08588F] transition-colors">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base sm:text-lg text-slate-900 leading-tight">
              صيدلية د. مينريت فائق
            </span>
            <span className="text-xs text-slate-500 font-medium tracking-tight">
              معًا لصحة أفضل — المحلة الكبرى
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm font-bold transition-all py-2 relative cursor-pointer ${
                  isActive
                    ? 'text-[#0A6EBD]'
                    : 'text-slate-700 hover:text-[#0A6EBD]'
                }`}
              >
                {item.labelAr}
                {isActive && (
                  <span className="absolute bottom-0 right-0 left-0 h-0.5 bg-[#0A6EBD] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right CTAs (Phone & WhatsApp - Always visible outside hamburger on mobile) */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`tel:${CONTACT_DATA.phone}`}
            onClick={() => trackPhoneClick({ source: 'header_main_cta', phoneNumber: CONTACT_DATA.phone })}
            className="p-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-[#0A6EBD] transition-colors flex items-center justify-center"
            title="اتصال هاتفي"
          >
            <Phone className="w-5 h-5 text-[#0A6EBD]" />
            <span className="hidden xl:inline me-2 text-xs font-bold text-slate-800">
              اتصال
            </span>
          </a>

          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick({ source: 'header_main_cta' })}
            className="inline-flex"
          >
            <Button
              variant="primary-whatsapp"
              size="sm"
              icon={<MessageCircle className="w-4 h-4 fill-slate-950" />}
              className="text-xs sm:text-sm font-bold shadow-xs"
            >
              <span className="hidden sm:inline">تواصل عبر واتساب</span>
              <span className="sm:hidden">واتساب</span>
            </Button>
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label="القائمة الرئيسية"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-6 space-y-4 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 text-right">
            القائمة الرئيسية
          </div>
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-right text-base font-bold py-3 px-4 rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#E6F1FA] text-[#0A6EBD]'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {item.labelAr}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            <a
              href={`tel:${CONTACT_DATA.phone}`}
              onClick={() => trackPhoneClick({ source: 'header_mobile_drawer', phoneNumber: CONTACT_DATA.phone })}
              className="w-full py-3 px-4 border border-slate-200 rounded-lg text-slate-800 font-bold flex items-center justify-center gap-2 hover:bg-slate-50"
            >
              <Phone className="w-4 h-4 text-[#0A6EBD]" />
              <span>اتصل بالصيدلية: {CONTACT_DATA.displayPhone}</span>
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick({ source: 'header_mobile_drawer' })}
              className="w-full"
            >
              <Button variant="primary-whatsapp" fullWidth icon={<MessageCircle className="w-5 h-5" />}>
                راسلنا عبر واتساب الآن
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
