const defaultHtml = "<div class=\"service-card\" id=\"service-card-1\">\n          <div class=\"service-card-inner\">\n            <div class=\"service-card-content\">\n              <h1>Visual DNA</h1>\n            </div>\n            <div class=\"service-card-img\">\n              <img\n                src=\"/images/services/service-1.jpg\"\n                alt=\"Experience Design\"\n              />\n            </div>\n          </div>\n        </div>\n        <div class=\"service-card\" id=\"service-card-2\">\n          <div class=\"service-card-inner\">\n            <div class=\"service-card-content\">\n              <h1>Brand Alchemy</h1>\n            </div>\n            <div class=\"service-card-img\">\n              <img\n                src=\"/images/services/service-2.jpg\"\n                alt=\"Experience Design\"\n              />\n            </div>\n          </div>\n        </div>\n        <div class=\"service-card\" id=\"service-card-3\">\n          <div class=\"service-card-inner\">\n            <div class=\"service-card-content\">\n              <h1>Feel First Design</h1>\n            </div>\n            <div class=\"service-card-img\">\n              <img\n                src=\"/images/services/service-3.jpg\"\n                alt=\"Experience Design\"\n              />\n            </div>\n          </div>\n        </div>\n        <div class=\"service-card\" id=\"service-card-4\">\n          <div class=\"service-card-inner\">\n            <div class=\"service-card-content\">\n              <h1>Human Clicks</h1>\n            </div>\n            <div class=\"service-card-img\">\n              <img\n                src=\"/images/services/service-4.jpg\"\n                alt=\"Experience Design\"\n              />\n            </div>\n          </div>\n        </div>";

export type ServicesSectionProps = {
  html?: string;
};

export function ServicesSection({ html = defaultHtml }: ServicesSectionProps) {
  return <section className="services" dangerouslySetInnerHTML={{ __html: html }} />;
}

export default ServicesSection;
