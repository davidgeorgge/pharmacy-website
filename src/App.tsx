/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * صيدلية د. مينريت فائق رزق الله - الموقع الرسمي
 */

import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { Header } from './components/composite/Header';
import { Footer } from './components/composite/Footer';
import { FloatingWhatsApp } from './components/composite/FloatingWhatsApp';
import { Breadcrumb } from './components/composite/Breadcrumb';
import { SEO } from './components/composite/SEO';
import { CORE_SERVICES, ADDITIONAL_SERVICES } from './content';

import { HomepageTemplate } from './templates/HomepageTemplate';
import { ServicesOverviewTemplate } from './templates/ServicesOverviewTemplate';
import { ServiceDetailTemplate } from './templates/ServiceDetailTemplate';
import { HomeNursingTemplate } from './templates/HomeNursingTemplate';
import { MedicineAvailabilityTemplate } from './templates/MedicineAvailabilityTemplate';
import { DeliveryTemplate } from './templates/DeliveryTemplate';
import { ProductsOverviewTemplate } from './templates/ProductsOverviewTemplate';
import { AboutTemplate } from './templates/AboutTemplate';
import { WhyChooseUsTemplate } from './templates/WhyChooseUsTemplate';
import { ContactTemplate } from './templates/ContactTemplate';
import { FAQTemplate } from './templates/FAQTemplate';
import { PrivacyPolicyTemplate } from './templates/PrivacyPolicyTemplate';
import { NotFoundTemplate } from './templates/NotFoundTemplate';

export default function App() {
  const parseHashRoute = (): { page: PageId; serviceSlug: string } => {
    const rawHash = typeof window !== 'undefined' ? window.location.hash.replace(/^#\/?/, '') : '';
    if (!rawHash || rawHash === 'home') {
      return { page: 'home', serviceSlug: 'otc-consultation' };
    }

    const parts = rawHash.split('/');
    const route = parts[0];
    const slug = parts[1];

    if (route === 'services') {
      if (slug) {
        if (slug === 'home-nursing') return { page: 'home-nursing', serviceSlug: slug };
        if (slug === 'medicine-availability' || slug === 'medicine-availability-request') return { page: 'medicine-availability', serviceSlug: 'medicine-availability-request' };
        if (slug === 'delivery' || slug === 'delivery-service') return { page: 'delivery', serviceSlug: 'delivery-service' };
        return { page: 'service-detail', serviceSlug: slug };
      }
      return { page: 'services', serviceSlug: 'otc-consultation' };
    }

    if (route === 'service' && slug) {
      if (slug === 'home-nursing') return { page: 'home-nursing', serviceSlug: slug };
      if (slug === 'medicine-availability' || slug === 'medicine-availability-request') return { page: 'medicine-availability', serviceSlug: 'medicine-availability-request' };
      if (slug === 'delivery' || slug === 'delivery-service') return { page: 'delivery', serviceSlug: 'delivery-service' };
      return { page: 'service-detail', serviceSlug: slug };
    }

    const validPages: PageId[] = [
      'home',
      'services',
      'service-detail',
      'home-nursing',
      'medicine-availability',
      'delivery',
      'products',
      'about',
      'why-us',
      'contact',
      'faq',
      'privacy',
    ];

    if (validPages.includes(route as PageId)) {
      let defaultSlug = 'otc-consultation';
      if (route === 'home-nursing') defaultSlug = 'home-nursing';
      if (route === 'medicine-availability') defaultSlug = 'medicine-availability-request';
      if (route === 'delivery') defaultSlug = 'delivery-service';
      return { page: route as PageId, serviceSlug: slug || defaultSlug };
    }

    return { page: 'not-found', serviceSlug: 'otc-consultation' };
  };

  const initialRoute = parseHashRoute();
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [currentServiceSlug, setCurrentServiceSlug] = useState<string>(initialRoute.serviceSlug);

  // Sync state with URL hash change
  useEffect(() => {
    const handleHashChange = () => {
      const { page, serviceSlug } = parseHashRoute();
      setCurrentPage(page);
      if (serviceSlug) {
        setCurrentServiceSlug(serviceSlug);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId, serviceSlug?: string) => {
    let targetHash = '#/' + page;
    if (serviceSlug) {
      if (serviceSlug === 'home-nursing' || page === 'home-nursing') {
        targetHash = '#/home-nursing';
      } else if (serviceSlug === 'medicine-availability-request' || serviceSlug === 'medicine-availability' || page === 'medicine-availability') {
        targetHash = '#/medicine-availability';
      } else if (serviceSlug === 'delivery-service' || serviceSlug === 'delivery' || page === 'delivery') {
        targetHash = '#/delivery';
      } else {
        targetHash = `#/service/${serviceSlug}`;
      }
    } else if (page === 'home') {
      targetHash = '#/';
    }

    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      const { page: targetPage, serviceSlug: targetSlug } = parseHashRoute();
      setCurrentPage(targetPage);
      if (targetSlug) setCurrentServiceSlug(targetSlug);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomepageTemplate onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesOverviewTemplate onNavigate={handleNavigate} />;
      case 'service-detail':
        return (
          <ServiceDetailTemplate
            serviceSlug={currentServiceSlug}
            onNavigate={handleNavigate}
          />
        );
      case 'home-nursing':
        return <HomeNursingTemplate onNavigate={handleNavigate} />;
      case 'medicine-availability':
        return <MedicineAvailabilityTemplate onNavigate={handleNavigate} />;
      case 'delivery':
        return <DeliveryTemplate onNavigate={handleNavigate} />;
      case 'products':
        return <ProductsOverviewTemplate onNavigate={handleNavigate} />;
      case 'about':
        return <AboutTemplate onNavigate={handleNavigate} />;
      case 'why-us':
        return <WhyChooseUsTemplate onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactTemplate onNavigate={handleNavigate} />;
      case 'faq':
        return <FAQTemplate onNavigate={handleNavigate} />;
      case 'privacy':
        return <PrivacyPolicyTemplate onNavigate={handleNavigate} />;
      default:
        return <NotFoundTemplate onNavigate={handleNavigate} />;
    }
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans flex flex-col justify-between selection:bg-[#0A6EBD] selection:text-white"
    >
      {/* SEO Head Management */}
      <SEO currentPage={currentPage} serviceSlug={currentServiceSlug} />

      {/* Header */}
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
        <Breadcrumb
          currentPage={currentPage}
          currentTitle={[...CORE_SERVICES, ...ADDITIONAL_SERVICES].find(s => s.slug === currentServiceSlug)?.titleAr}
          onNavigate={handleNavigate}
        />
        {renderCurrentPage()}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Persistent Floating WhatsApp Action */}
      <FloatingWhatsApp />
    </div>
  );
}
