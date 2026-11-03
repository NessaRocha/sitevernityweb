/**
 * Interface para eventos de analytics
 */
export interface AnalyticsEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
  customParameters?: Record<string, unknown>;
}

/**
 * Interface para dados de página
 */
export interface PageViewData {
  page_title: string;
  page_location: string;
  page_referrer?: string;
}

/**
 * Serviço de Google Analytics
 */
class GoogleAnalytics {
  private isInitialized = false;

  /**
   * Inicializa o Google Analytics
   */
  initialize(): void {
    if (typeof window === 'undefined' || this.isInitialized) return;
    // GA4 is loaded once by Ga4Root. Do not inject a second gtag/js tag.
    if (typeof window.gtag === 'function') {
      this.isInitialized = true;
    }
  }

  /**
   * Envia evento de página visualizada
   */
  trackPageView(data: PageViewData): void {
    void data;
  }

  /**
   * Envia evento customizado
   */
  trackEvent(event: AnalyticsEvent): void {
    void event;
  }

  /**
   * Envia evento de conversão
   */
  trackConversion(conversionId: string, conversionLabel: string, value?: number): void {
    void conversionId;
    void conversionLabel;
    void value;
  }
}

/**
 * Serviço de Facebook Pixel
 */
class FacebookPixel {
  private isInitialized = false;

  /**
   * Inicializa o Facebook Pixel
   */
  initialize(): void {
    // Pixel is out of scope. Do not inject a second tracking tag.
  }

  /**
   * Envia evento de página visualizada
   */
  trackPageView(): void {
    if (!this.isInitialized || typeof window === 'undefined') return;

    window.fbq('track', 'PageView');
  }

  /**
   * Envia evento customizado
   */
  trackEvent(eventName: string, parameters?: Record<string, unknown>): void {
    if (!this.isInitialized || typeof window === 'undefined') return;

    window.fbq('track', eventName, parameters);
  }
}

/**
 * Serviço principal de analytics
 */
export class AnalyticsService {
  private googleAnalytics: GoogleAnalytics;
  private facebookPixel: FacebookPixel;

  constructor() {
    this.googleAnalytics = new GoogleAnalytics();
    this.facebookPixel = new FacebookPixel();
  }

  /**
   * Inicializa todos os serviços de analytics
   */
  initialize(): void {
    this.googleAnalytics.initialize();
  }

  /**
   * Envia evento de página visualizada
   */
  trackPageView(data: PageViewData): void {
    this.googleAnalytics.trackPageView(data);
    this.facebookPixel.trackPageView();
  }

  /**
   * Envia evento customizado
   */
  trackEvent(event: AnalyticsEvent): void {
    this.googleAnalytics.trackEvent(event);
    this.facebookPixel.trackEvent(event.action, event.customParameters);
  }

  /**
   * Envia evento de conversão
   */
  trackConversion(conversionId: string, conversionLabel: string, value?: number): void {
    this.googleAnalytics.trackConversion(conversionId, conversionLabel, value);
  }

  /**
   * Envia evento de contato
   */
  trackContact(method: 'email' | 'whatsapp' | 'form'): void {
    this.trackEvent({
      action: 'contact',
      category: 'engagement',
      label: method
    });
  }

  /**
   * Envia evento de visualização de portfólio
   */
  trackPortfolioView(projectName: string): void {
    this.trackEvent({
      action: 'view_item',
      category: 'portfolio',
      label: projectName
    });
  }

  /**
   * Envia evento de clique em CTA
   */
  trackCTAClick(ctaType: string, location: string): void {
    this.trackEvent({
      action: 'click',
      category: 'cta',
      label: `${ctaType}_${location}`
    });
  }
}

/**
 * Instância global do serviço de analytics
 */
export const analytics = new AnalyticsService();

/**
 * Funções de conveniência para tracking
 */
export function trackEvent(event: AnalyticsEvent): void {
  analytics.trackEvent(event);
}

export function trackPageView(data: PageViewData): void {
  analytics.trackPageView(data);
}

export function trackContact(method: 'email' | 'whatsapp' | 'form'): void {
  analytics.trackContact(method);
}

export function trackPortfolioView(projectName: string): void {
  analytics.trackPortfolioView(projectName);
}

export function trackCTAClick(ctaType: string, location: string): void {
  analytics.trackCTAClick(ctaType, location);
}
