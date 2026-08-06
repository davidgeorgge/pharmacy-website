import React from 'react';
import { PageId } from '../../types';
import { ALL_SERVICES } from '../../content/services';
import { ServiceCard } from './ServiceCard';

interface RelatedServicesProps {
  currentServiceSlug: string;
  onSelectService: (serviceSlug: string) => void;
  title?: string;
  onNavigate?: (page: PageId, serviceSlug?: string) => void;
  className?: string;
}

export const RelatedServices: React.FC<RelatedServicesProps> = ({
  currentServiceSlug,
  onSelectService,
  title = 'قد يهمك أيضًا من خدماتنا',
  onNavigate,
  className = '',
}) => {
  // Exclude current service and select top 3 related services from services.ts
  const relatedServices = ALL_SERVICES.filter(
    (service) => service.slug !== currentServiceSlug
  ).slice(0, 3);

  if (relatedServices.length === 0) {
    return null;
  }

  return (
    <section className={`space-y-6 ${className}`}>
      <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
          {title}
        </h2>
        {onNavigate && (
          <button
            onClick={() => onNavigate('services')}
            className="text-xs font-bold text-[#0A6EBD] hover:underline cursor-pointer"
          >
            عرض جميع الخدمات
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relatedServices.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onSelectService={onSelectService}
          />
        ))}
      </div>
    </section>
  );
};
