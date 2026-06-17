import { ArrowRight, Factory, Truck, ShoppingBag, HeartPulse, Landmark, Banknote, Package, Link } from 'lucide-react';
import { useApp } from '../lib/context';

const INDUSTRIES = [
  {
    icon: Factory,
    name: 'Manufacturing',
    color: '#1e3a8a',
    challenge: 'Complex multi-entity, multi-country invoice flows with high transaction volumes and strict VAT compliance requirements.',
    solution: 'SCAISYS automates invoice generation, ERP-to-authority connectivity, and real-time compliance monitoring for manufacturing operations across the GCC.',
  },
  {
    icon: Truck,
    name: 'Logistics & Transportation',
    color: '#0f766e',
    challenge: 'Cross-border invoice complexity with multiple VAT jurisdictions, carrier billing, and customs clearance documentation requirements.',
    solution: 'Unified e-invoice platform managing cross-border transactions, carrier invoices, and customs compliance in a single integrated workflow.',
  },
  {
    icon: ShoppingBag,
    name: 'Retail & E-Commerce',
    color: '#9f1239',
    challenge: 'High-volume B2C and B2B invoice processing with multiple point-of-sale systems, returns management, and real-time tax reporting.',
    solution: 'Scalable e-invoice architecture connecting retail POS, ERP, and e-commerce platforms to UAE FTA and ZATCA in real time.',
  },
  {
    icon: HeartPulse,
    name: 'Healthcare',
    color: '#065f46',
    challenge: 'Complex billing with insurance claims, government payers, patient invoicing, and strict regulatory documentation requirements.',
    solution: 'Healthcare-specific e-invoice workflows integrating hospital management systems with e-invoice authorities and insurance networks.',
  },
  {
    icon: Landmark,
    name: 'Government & Public Sector',
    color: '#1e3a8a',
    challenge: 'Mandatory e-invoicing for government procurement, supplier payments, and inter-agency transactions requiring full audit trails.',
    solution: 'Government-grade e-invoice implementation with full PEPPOL compliance, digital signing, and tamper-proof audit trail management.',
  },
  {
    icon: Banknote,
    name: 'Financial Services',
    color: '#b8860b',
    challenge: 'Complex financial instruments, inter-bank invoicing, and strict regulatory reporting requirements across multiple jurisdictions.',
    solution: 'Specialized financial services e-invoice solution handling complex instrument billing, regulatory reporting, and cross-border compliance.',
  },
  {
    icon: Package,
    name: 'Distribution',
    color: '#6d28d9',
    challenge: 'Multi-tier distribution networks with complex rebate structures, credit notes, and high-frequency invoice generation requirements.',
    solution: 'Distribution-optimized e-invoice platform managing rebates, credit notes, and high-volume transaction processing with real-time compliance.',
  },
  {
    icon: Link,
    name: 'Supply Chain',
    color: '#0369a1',
    challenge: 'End-to-end supply chain visibility requires seamless invoice data flow between suppliers, buyers, logistics, and tax authorities.',
    solution: 'Supply chain e-invoice ecosystem connecting all nodes — from supplier onboarding to buyer reconciliation — with AI-powered exception management.',
  },
];

export default function IndustriesSolutions() {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  const arIndustryNames: Record<string, string> = {
    'Manufacturing': 'التصنيع',
    'Logistics & Transportation': 'اللوجستيات',
    'Retail & E-Commerce': 'التجزئة والتجارة الإلكترونية',
    'Healthcare': 'الرعاية الصحية',
    'Government & Public Sector': 'الحكومة',
    'Financial Services': 'الخدمات المالية',
    'Distribution': 'التوزيع',
    'Supply Chain': 'سلسلة التوريد',
  };

  return (
    <section id="industries" className="py-20 lg:py-28" style={{ background: 'var(--bg-section-alt)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="badge-blue mb-4">{isAr ? 'الصناعات والحلول' : 'Industries & Solutions'}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-5" style={{ color: 'var(--text-primary)' }}>
            {isAr ? 'حلول مخصصة لكل قطاع' : 'Tailored Solutions for Every Sector'}
          </h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {isAr
              ? 'كل صناعة تواجه تحديات فريدة في الفاتورة الإلكترونية. توفر SCAISYS حلول امتثال خاصة بكل قطاع مصممة حول الواقع التنظيمي والتشغيلي والتكنولوجي لأعمالك.'
              : 'Every industry faces unique e-invoice challenges. SCAISYS delivers sector-specific compliance solutions designed around the regulatory, operational, and technology realities of your business.'
            }
          </p>
        </div>

        {/* Industry cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.name}
                className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col group hover:border-[#2563eb] hover:shadow-lg transition-all duration-250 reveal"
                style={{ transitionDelay: `${(i % 4) * 0.08}s`, background: 'var(--bg-card)', borderColor: 'var(--card-border)' }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-200 group-hover:scale-110"
                  style={{ background: `${ind.color}12`, border: `1px solid ${ind.color}20` }}
                >
                  <Icon size={22} style={{ color: ind.color }} />
                </div>

                <h3 className="font-bold text-base mb-3" style={{ color: 'var(--text-primary)' }}>{isAr ? arIndustryNames[ind.name] || ind.name : ind.name}</h3>

                {/* Challenge */}
                <div className="mb-3">
                  <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--text-faint)' }}>{isAr ? 'التحدي' : 'Challenge'}</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{ind.challenge}</p>
                </div>

                {/* Solution */}
                <div className="mb-4 flex-1">
                  <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: ind.color }}>{isAr ? 'حلنا' : 'Our Solution'}</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{ind.solution}</p>
                </div>

                <button
                  className="flex items-center gap-1.5 text-sm font-semibold transition-all duration-200 group-hover:gap-2.5 mt-auto"
                  style={{ color: ind.color }}
                >
                  {isAr ? 'اعرف المزيد' : 'Learn More'} <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom call to action */}
        <div className="mt-14 grid md:grid-cols-3 gap-5 reveal">
          {[
            { label: isAr ? 'تحدث مع متخصص' : 'Speak to a Specialist', desc: isAr ? 'احصل على نصيحة خاصة بالصناعة من خبراء الامتثال لدينا.' : 'Get industry-specific advice from our compliance experts.', cta: isAr ? 'احجز استدعاء' : 'Book a Call', section: 'contact' },
            { label: isAr ? 'تحميل دليل الصناعة' : 'Download Industry Guide', desc: isAr ? 'احصل على أدلتنا الشاملة لتنفيذ الفاتورة الإلكترونية في منطقة الخليج.' : 'Access our comprehensive GCC e-invoice implementation guides.', cta: isAr ? 'احصل على الدليل' : 'Get the Guide', section: 'contact' },
            { label: isAr ? 'طلب عرض توضيحي' : 'Request a Demo', desc: isAr ? 'شاهد SCAISYS قيد التشغيل مع عرض توضيحي مباشر خاص بالصناعة.' : 'See SCAISYS in action with a live, industry-specific demonstration.', cta: isAr ? 'اطلب عرضاً توضيحياً' : 'Request Demo', section: 'contact' },
          ].map(item => (
            <div key={item.label} className="corp-card-blue p-6 rounded-2xl text-center">
              <h4 className="font-bold text-base mb-2" style={{ color: 'var(--corp-blue)' }}>{item.label}</h4>
              <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
              <a
                href={`#${item.section}`}
                onClick={e => { e.preventDefault(); document.getElementById(item.section)?.scrollIntoView({ behavior: 'smooth' }); }}
                className="btn-primary text-sm py-2.5 px-5 inline-flex"
              >
                {item.cta} <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
