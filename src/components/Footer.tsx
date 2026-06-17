import { Mail, Phone, MapPin, Linkedin, Twitter, Youtube, ArrowRight } from 'lucide-react';
import { useApp } from '../lib/context';

interface FooterProps {
  onNavigate: (section: string) => void;
}

const FOOTER_LINKS = {
  company: [
    { label: 'About SCAISYS', arLabel: 'عن SCAISYS', section: 'about' },
    { label: 'Our Mission & Vision', arLabel: 'مهمتنا ورؤيتنا', section: 'about' },
    { label: 'Careers', arLabel: 'الوظائف', section: 'careers' },
    { label: 'Contact Us', arLabel: 'اتصل بنا', section: 'contact' },
  ],
  services: [
    { label: 'E-Invoice Implementation', arLabel: 'تنفيذ الفاتورة الإلكترونية', section: 'services' },
    { label: 'ERP Integration', arLabel: 'تكامل ERP', section: 'services' },
    { label: 'PEPPOL Integration', arLabel: 'تكامل PEPPOL', section: 'services' },
    { label: 'Compliance Advisory', arLabel: 'استشارة الامتثال', section: 'services' },
    { label: 'AI Advisory Services', arLabel: 'خدمات الاستشارة بالذكاء الاصطناعي', section: 'services' },
    { label: 'Managed Services', arLabel: 'الخدمات المُدارة', section: 'services' },
  ],
  industries: [
    { label: 'Manufacturing', arLabel: 'التصنيع', section: 'industries' },
    { label: 'Retail & E-Commerce', arLabel: 'التجزئة والتجارة الإلكترونية', section: 'industries' },
    { label: 'Healthcare', arLabel: 'الرعاية الصحية', section: 'industries' },
    { label: 'Financial Services', arLabel: 'الخدمات المالية', section: 'industries' },
    { label: 'Logistics & Transport', arLabel: 'اللوجستيات والنقل', section: 'industries' },
    { label: 'Government & Public', arLabel: 'الحكومة والقطاع العام', section: 'industries' },
  ],
  compliance: [
    { label: 'UAE FTA Compliance', arLabel: 'امتثال FTA الإمارات', section: 'services' },
    { label: 'ZATCA Phase 2', arLabel: 'مرحلة ZATCA 2', section: 'services' },
    { label: 'PEPPOL Framework', arLabel: 'إطار عمل PEPPOL', section: 'services' },
    { label: 'Singapore InvoiceNow', arLabel: 'Singapore InvoiceNow', section: 'services' },
    { label: 'AI Advisor', arLabel: 'مستشار الذكاء الاصطناعي', section: 'ai-advisor' },
  ],
};

export default function Footer({ onNavigate }: FooterProps) {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  return (
    <footer className="bg-[#0f172a] text-white">

      {/* CTA strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              {isAr ? 'هل أنت مستعد لتحقيق الامتثال؟' : 'Ready to Achieve E-Invoice Compliance?'}
            </h3>
            <p className="text-[#94a3b8] text-sm">
              {isAr ? 'انضم إلى 85+ مؤسسة في دول الخليج المتوافقة بالفعل مع SCAISYS.' : 'Join 85+ GCC enterprises already compliant with SCAISYS.'}
            </p>
          </div>
          <button
            onClick={() => onNavigate('contact')}
            className="shrink-0 inline-flex items-center gap-2 px-7 py-3 bg-[#1e3a8a] hover:bg-[#1e40af] text-white font-semibold rounded-lg transition-colors text-sm"
          >
            {isAr ? 'احصل على استشارة مجانية' : 'Get a Free Consultation'} <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <img
              src="/WhatsApp_Image_2026-05-22_at_6.49.22_PM-removebg-preview.png"
              alt="SCAISYS"
              className="h-14 w-auto object-contain mb-4"
              style={{ maxWidth: '200px', filter: 'brightness(0) invert(1)' }}
            />
            <p className="text-[#94a3b8] text-sm leading-relaxed mb-6">
              AI-powered e-invoice implementation, ERP integration, and compliance automation
              for enterprises across the GCC region.
            </p>

            {/* Contact info */}
            <ul className="space-y-3 mb-6">
              <li>
                <a href="mailto:afrozwalile@gmail.com"
                  className="flex items-center gap-2.5 text-[#94a3b8] hover:text-white text-sm transition-colors">
                  <Mail size={14} className="text-[#3b82f6] shrink-0" />
                  afrozwalile@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+971556553467"
                  className="flex items-center gap-2.5 text-[#94a3b8] hover:text-white text-sm transition-colors">
                  <Phone size={14} className="text-[#3b82f6] shrink-0" />
                  +971 55 655 3467
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[#94a3b8] text-sm">
                <MapPin size={14} className="text-[#3b82f6] shrink-0 mt-0.5" />
                Dubai, United Arab Emirates
              </li>
            </ul>

            {/* Social links */}
            <div className="flex gap-2.5">
              {[
                { icon: Linkedin, label: 'LinkedIn' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Youtube, label: 'YouTube' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 hover:bg-[#1e3a8a] border border-white/10 hover:border-[#1e3a8a] flex items-center justify-center text-[#94a3b8] hover:text-white transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">{isAr ? 'الشركة' : 'Company'}</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.company.map(item => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.section)}
                    className="text-[#94a3b8] hover:text-white text-sm transition-colors text-left"
                  >
                    {isAr ? item.arLabel : item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">{isAr ? 'الخدمات' : 'Services'}</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.services.map(item => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.section)}
                    className="text-[#94a3b8] hover:text-white text-sm transition-colors text-left"
                  >
                    {isAr ? item.arLabel : item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">{isAr ? 'الصناعات' : 'Industries'}</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.industries.map(item => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.section)}
                    className="text-[#94a3b8] hover:text-white text-sm transition-colors text-left"
                  >
                    {isAr ? item.arLabel : item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Compliance */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">{isAr ? 'الامتثال' : 'Compliance'}</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.compliance.map(item => (
                <li key={item.label}>
                  <button
                    onClick={() => onNavigate(item.section)}
                    className="text-[#94a3b8] hover:text-white text-sm transition-colors text-left"
                  >
                    {isAr ? item.arLabel : item.label}
                  </button>
                </li>
              ))}
            </ul>

            {/* Certifications */}
            <div className="mt-6 space-y-2">
              {['UAE FTA Certified', 'ZATCA Phase 2 Ready', 'PEPPOL Accredited', 'ISO 27001'].map(cert => (
                <div key={cert} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/10 rounded-md text-xs text-[#94a3b8] mr-1.5 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] shrink-0" />
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#64748b] text-xs">
            &copy; 2026 SCAISYS. All Rights Reserved. Supply Chain AI Systems.
          </p>

          <div className="flex items-center gap-5">
            <a href="#" className="text-[#64748b] hover:text-[#94a3b8] text-xs transition-colors">Privacy Policy</a>
            <a href="#" className="text-[#64748b] hover:text-[#94a3b8] text-xs transition-colors">Terms of Use</a>
            <a href="#" className="text-[#64748b] hover:text-[#94a3b8] text-xs transition-colors">Cookie Policy</a>
          </div>

          {/* Language switcher - removed as it now uses useApp context */}
        </div>
      </div>
    </footer>
  );
}
