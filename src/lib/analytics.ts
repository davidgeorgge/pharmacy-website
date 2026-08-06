/**
 * Analytics Helper Library
 * 
 * Reusable event tracking functions for user interactions across the application.
 * Designed to be provider-agnostic so Google Analytics, Facebook Pixel, Mixpanel,
 * or custom telemetry providers can be hooked in without modifying UI components.
 */

export type AnalyticsEventType =
  | 'whatsapp_click'
  | 'phone_click'
  | 'google_maps_click'
  | 'form_submission'
  | 'page_view'
  | 'custom_event';

export interface AnalyticsEventPayload {
  event: AnalyticsEventType;
  timestamp: string;
  source?: string;
  serviceSlug?: string;
  phoneNumber?: string;
  mapUrl?: string;
  formName?: string;
  formData?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
}

/**
 * Generic core tracking function.
 * Logs event to console in development and dispatches a custom browser event
 * so analytics adapters can subscribe globally.
 */
export function trackEvent(
  event: AnalyticsEventType,
  payload: Omit<AnalyticsEventPayload, 'event' | 'timestamp'>
): AnalyticsEventPayload {
  const fullPayload: AnalyticsEventPayload = {
    event,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  // Dispatch custom browser event for listener/integration scripts
  if (typeof window !== 'undefined') {
    try {
      window.dispatchEvent(
        new CustomEvent('pharmacy_analytics_event', {
          detail: fullPayload,
        })
      );
    } catch {
      // Fail silently if window or CustomEvent is restricted
    }
  }

  // Developer visibility log
  if (typeof window !== 'undefined' && (import.meta as any).env?.DEV) {
    console.info(`[Analytics Tracked]: ${event}`, fullPayload);
  }

  return fullPayload;
}

/**
 * Track WhatsApp CTA Clicks
 */
export function trackWhatsAppClick(params?: {
  source?: string;
  serviceSlug?: string;
  message?: string;
  metadata?: Record<string, unknown>;
}) {
  return trackEvent('whatsapp_click', {
    source: params?.source || 'general_cta',
    serviceSlug: params?.serviceSlug,
    metadata: {
      messagePreview: params?.message?.substring(0, 50),
      ...params?.metadata,
    },
  });
}

/**
 * Track Direct Phone Call Clicks
 */
import { CONTACT_DATA } from '../content';

export function trackPhoneClick(params?: {
  source?: string;
  phoneNumber?: string;
  metadata?: Record<string, unknown>;
}) {
  return trackEvent('phone_click', {
    source: params?.source || 'header_or_footer',
    phoneNumber: params?.phoneNumber || CONTACT_DATA.phone,
    metadata: params?.metadata,
  });
}

/**
 * Track Google Maps / Location Button Clicks
 */
export function trackGoogleMapsClick(params?: {
  source?: string;
  mapUrl?: string;
  metadata?: Record<string, unknown>;
}) {
  return trackEvent('google_maps_click', {
    source: params?.source || 'contact_page_or_map_embed',
    mapUrl: params?.mapUrl,
    metadata: params?.metadata,
  });
}

/**
 * Track Form Submissions (Medicine Search, Delivery Request, etc.)
 */
export function trackFormSubmission(
  formName: string,
  formData?: Record<string, unknown>,
  source?: string
) {
  return trackEvent('form_submission', {
    formName,
    source: source || 'form_component',
    formData,
  });
}
