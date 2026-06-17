import { ArrowRight, FileText, Layers, Globe, Shield, Cpu, Settings, TrendingUp, Calculator } from 'lucide-react';
import { useApp } from '../lib/context';

interface ServicesSectionProps {}

const SERVICES = [
  {
    icon: FileText,
    title: 'E-Invoice Implementation',
    color: '#1e3a8a',
    desc: 'End-to-end e-invoice implementation for UAE FTA and Saudi Arabia ZATCA Phase 1 & 2. Our AI-augmented teams deliver compliant solutions in 4–8 weeks.',
    highlights: ['UAE FTA Compliant', 'ZATCA Phase 2 Ready', 'Phase 1 & 2 Clearance'],
  },
  {
    icon: Layers,
    title: 'ERP Integration',
    color: '#0f766e',
    desc: 'Pre-built connectors for SAP, Oracle, Microsoft Dynamics 365, Odoo, Sage, and all major ERP systems. Zero ERP replacement needed.',
    highlights: ['SAP S/4HANA', 'Oracle Fusion', 'MS Dynamics 365', 'Odoo & Sage'],
  },
  {
    icon: Globe,
    title: 'PEPPOL Integration',
    color: '#0369a1',
    desc: 'Full PEPPOL Access Point integration for UAE, Singapore InvoiceNow, and cross-border e-invoice exchange on the global PEPPOL network.',
    highlights: ['UAE PEPPOL', 'Singapore InvoiceNow', 'BIS Billing 3.0'],
  },
  {
    icon: Shield,
    title: 'Compliance Advisory',
    color: '#065f46',
    desc: 'Expert regulatory advisory on UAE, Saudi Arabia, Qatar, Bahrain, and GCC-wide e-invoice compliance requirements, timelines, and mandates.',
    highlights: ['Regulatory Gap Analysis', 'Compliance Roadmap', 'Audit Preparation'],
  },
  {
    icon: Cpu,
    title: 'AI Advisory Services',
    color: '#6d28d9',
    desc: 'Strategic AI advisory to transform your finance, tax, and supply chain operations — from intelligent invoice processing to predictive risk monitoring.',
    highlights: ['AI Strategy', 'Process Automation', 'Predictive Analytics'],
  },
  {
    icon: Settings,
    title: 'Managed Services',
    color: '#b8860b',
    desc: 'Fully managed e-invoice operations — we handle compliance monitoring, system updates, error resolution, and regulatory changes on your behalf.',
    highlights: ['24/7 Monitoring', 'SLA-Based Support', 'Regulatory Updates'],
  },
  {
    icon: TrendingUp,
    title: 'Digital Transformation',
    color: '#9f1239',
    desc: 'End-to-end digital transformation consulting for finance and tax operations — process re-engineering, automation, and enterprise modernization.',
    highlights: ['Process Re-engineering', 'Change Management', 'Enterprise Modernization'],
  },
  {
    icon: Calculator,
    title: 'Tax Technology Consulting',
    color: '#1e3a8a',
    desc: 'Specialized tax technology consulting for VAT, e-invoicing, and indirect tax automation — aligned with UAE, Saudi, and GCC regulatory requirements.',
    highlights: ['VAT Automation', 'Tax Engine Setup', 'Indirect Tax Advisory'],
  },
];

export default function ServicesSection() {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  return (
    <section id="services" className="py-20 lg:py-28" style={{ background: 'var(--bg-page)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="badge-blue mb-4">{isAr ? 'المنتجات والخدمات' : 'Products & Services'}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-5" style={{ color: 'var(--text-primary)' }}>
            {isAr ? 'حلول شاملة للفاتورة الإلكترونية والامتثال' : 'Comprehensive E-Invoice & Compliance Solutions'}
          </h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {isAr
              ? 'من التقييم الأولي للامتثال إلى عمليات الفاتورة الإلكترونية المُدارة بالكامل - توفر SCAISYS كل طبقة من التكنولوجيا والاستشارات وخبرة التنفيذ التي تحتاجها مؤسستك.'
              : 'From initial compliance assessment to fully managed e-invoice operations — SCAISYS delivers every layer of technology, advisory, and implementation expertise your organization needs.'
            }
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((svc, i) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="corp-card p-6 flex flex-col reveal group"
                style={{ transitionDelay: `${(i % 4) * 0.08}s` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: `${svc.color}15`, border: `1px solid ${svc.color}25` }}
                >
                  <Icon size={22} style={{ color: svc.color }} />
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: 'var(--text-primary)' }}>{svc.title}</h3>
                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--text-muted)' }}>{svc.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {svc.highlights.map(h => (
                    <span key={h} className="text-xs px-2.5 py-1 rounded-full" style={{ background: `${svc.color}10`, color: svc.color, border: `1px solid ${svc.color}20` }}>
                      {h}
                    </span>
                  ))}
                </div>
                <button
                  className="flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 group-hover:gap-2.5"
                  style={{ color: svc.color }}
                >
                  Learn More <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>

        {/* CTA banner */}
        <div className="mt-14 rounded-2xl bg-gradient-to-r from-[#1e3a8a] to-[#1e40af] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 reveal">
          <div>
            <h3 className="text-white font-bold text-xl mb-2">{isAr ? 'هل أنت مستعد لتحقيق الامتثال؟' : 'Ready to Achieve E-Invoice Compliance?'}</h3>
            <p className="text-blue-200 text-sm">{isAr ? 'سيقوم خبراؤنا بتقييم إعدادك الحالي والتوصية بأسرع طريق للامتثال.' : 'Our experts will assess your current setup and recommend the fastest compliance path.'}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a href="#contact" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="px-7 py-3 bg-white text-[#1e3a8a] font-bold rounded-lg hover:bg-blue-50 transition-colors text-sm whitespace-nowrap">
              {isAr ? 'استشارة مجانية' : 'Free Consultation'}
            </a>
            <a href="#contact" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="px-7 py-3 border border-white/40 text-white font-semibold rounded-lg hover:bg-white/10 transition-colors text-sm whitespace-nowrap">
              {isAr ? 'عرض جميع الخدمات' : 'View All Services'}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
