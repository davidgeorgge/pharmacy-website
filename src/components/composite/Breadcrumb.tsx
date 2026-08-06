import React from 'react';
import { PageId } from '../../types';
import { ChevronLeft, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  page?: PageId;
  serviceSlug?: string;
}

interface BreadcrumbProps {
  currentPage: PageId;
  currentTitle?: string;
  customItems?: BreadcrumbItem[];
  onNavigate: (page: PageId, serviceSlug?: string) => void;
  className?: string;
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  currentPage,
  currentTitle,
  customItems,
  onNavigate,
  className = '',
}) => {
  // If current page is home, breadcrumbs are not necessary
  if (currentPage === 'home' && !customItems) {
    return null;
  }

  // Generate breadcrumb items based on current page
  const getItems = (): BreadcrumbItem[] => {
    if (customItems) {
      return customItems;
    }

    const homeItem: BreadcrumbItem = { label: 'الرئيسية', page: 'home' };

    switch (currentPage) {
      case 'services':
        return [homeItem, { label: 'خدماتنا' }];

      case 'service-detail':
        return [
          homeItem,
          { label: 'خدماتنا', page: 'services' },
          { label: currentTitle || 'تفاصيل الخدمة' },
        ];

      case 'home-nursing':
        return [
          homeItem,
          { label: 'خدماتنا', page: 'services' },
          { label: 'التمريض المنزلي' },
        ];

      case 'medicine-availability':
        return [
          homeItem,
          { label: 'خدماتنا', page: 'services' },
          { label: 'الاستفسار عن دواء' },
        ];

      case 'delivery':
        return [
          homeItem,
          { label: 'خدماتنا', page: 'services' },
          { label: 'خدمة التوصيل' },
        ];

      case 'products':
        return [
          homeItem,
          { label: 'خدماتنا', page: 'services' },
          { label: 'المنتجات والمستلزمات' },
        ];

      case 'about':
        return [homeItem, { label: 'من نحن' }];

      case 'why-us':
        return [homeItem, { label: 'لماذا نحن' }];

      case 'contact':
        return [homeItem, { label: 'تواصل معنا' }];

      case 'faq':
        return [homeItem, { label: 'الأسئلة الشائعة' }];

      case 'privacy':
        return [homeItem, { label: 'سياسة الخصوصية' }];

      case 'not-found':
        return [homeItem, { label: 'صفحة غير موجودة' }];

      default:
        return [homeItem, { label: currentTitle || 'التفاصيل' }];
    }
  };

  const items = getItems();

  return (
    <nav
      aria-label="مسار التصفح"
      className={`flex items-center text-xs font-medium text-slate-500 overflow-x-auto py-2 scrollbar-none dir-rtl ${className}`}
    >
      <ol className="flex items-center gap-1.5 whitespace-nowrap">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isHome = index === 0;

          return (
            <li key={index} className="flex items-center gap-1.5">
              {index > 0 && (
                <ChevronLeft className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              )}

              {isLast ? (
                <span
                  className="font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <button
                  onClick={() => item.page && onNavigate(item.page, item.serviceSlug)}
                  className="hover:text-[#0A6EBD] transition-colors focus:outline-none focus:ring-1 focus:ring-[#0A6EBD] rounded px-1 py-0.5 flex items-center gap-1 cursor-pointer"
                >
                  {isHome && <Home className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />}
                  <span>{item.label}</span>
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
