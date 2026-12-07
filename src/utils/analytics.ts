/**
 * Analytics Event Stubs
 *
 * These functions prepare instrumentation points for future analytics integration.
 * They do nothing unless PUBLIC_GA_ID (or similar) is configured in the environment.
 * Events match the specification in 04-technical-constraints.md §109-119.
 */

export type AnalyticsEvent =
  | 'hero_primary_cta_click'
  | 'hero_whatsapp_click'
  | 'category_nav_click'
  | 'catalog_filter_change'
  | 'experience_card_click'
  | 'experience_inquiry_click'
  | 'hostel_section_click'
  | 'gym_section_click'
  | 'social_link_click';

interface AnalyticsParams {
  [key: string]: string | number | boolean | undefined;
}

declare global {
  interface Window {
    tepuyAnalytics?: {
      track: (event: string, params?: AnalyticsParams) => void;
    };
  }
}

function isEnabled(): boolean {
  return typeof window !== 'undefined' && !!window.tepuyAnalytics?.track;
}

export function trackEvent(event: AnalyticsEvent, params?: AnalyticsParams): void {
  if (isEnabled()) {
    window.tepuyAnalytics!.track(event, params);
  } else if (import.meta.env.DEV) {
    console.debug('[Analytics:dev]', event, params);
  }
}

export function trackHeroPrimaryCtaClick(): void {
  trackEvent('hero_primary_cta_click', { location: 'hero' });
}

export function trackHeroWhatsAppClick(): void {
  trackEvent('hero_whatsapp_click', { location: 'hero' });
}

export function trackCategoryNavClick(category: string): void {
  trackEvent('category_nav_click', { category });
}

export function trackCatalogFilterChange(filters: Record<string, string | number | boolean>): void {
  trackEvent('catalog_filter_change', filters);
}

export function trackExperienceCardClick(experienceId: string, experienceName: string): void {
  trackEvent('experience_card_click', { experience_id: experienceId, experience_name: experienceName });
}

export function trackExperienceInquiryClick(experienceId: string, experienceName: string): void {
  trackEvent('experience_inquiry_click', { experience_id: experienceId, experience_name: experienceName });
}

export function trackHostelSectionClick(): void {
  trackEvent('hostel_section_click', { section: 'hostel' });
}

export function trackGymSectionClick(): void {
  trackEvent('gym_section_click', { section: 'gym' });
}

export function trackSocialLinkClick(platform: string): void {
  trackEvent('social_link_click', { platform });
}