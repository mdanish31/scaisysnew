import { useEffect, useRef, useState } from 'react';
import { CheckCircle, Target, Eye, Heart } from 'lucide-react';
import { useApp } from '../lib/context';

const STATS = [
  { value: 120, suffix: '+', label: 'Projects Delivered', desc: 'Successful e-invoice and ERP implementations across the GCC region' },
  { value: 85,  suffix: '+', label: 'Clients Supported', desc: 'Enterprise, SME, and government-linked organizations served' },
  { value: 99,  suffix: '%', label: 'Compliance Success Rate', desc: 'First-time compliance success across all supported regulatory frameworks' },
  { value: 50,  suffix: '+', label: 'ERP Integrations', desc: 'Connectors built for SAP, Oracle, Dynamics, Odoo, and custom systems' },
];

const VALUES = [
  { title: 'Client Success First', desc: 'We measure our success by the compliance outcomes and operational value we deliver to every client.' },
  { title: 'Innovation-Driven', desc: 'We continuously invest in AI and automation to keep our clients ahead of regulatory change.' },
  { title: 'Trusted Expertise', desc: 'Our team brings deep domain knowledge in UAE, Saudi, and GCC e-invoice regulations.' },
  { title: 'Transparent Delivery', desc: 'Clear timelines, honest communication, and no surprises — from kickoff to go-live.' },
];

function useCountUp(target: number, duration = 1800, start = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    let frame = 0;
    const steps = 60;
    const interval = setInterval(() => {
      frame++;
      const t = frame / steps;
      const ease = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * ease));
      if (frame >= steps) clearInterval(interval);
    }, duration / steps);
    return () => clearInterval(interval);
  }, [start, target, duration]);
  return val;
}

function StatCard({ stat, idx, inView }: { stat: typeof STATS[0]; idx: number; inView: boolean }) {
  const { lang } = useApp();
  const val = useCountUp(stat.value, 1800, inView);
  const isAr = lang === 'ar';

  const arLabels: Record<string, string> = {
    'Projects Delivered': 'مشروع منجز',
    'Clients Supported': 'عميل مدعوم',
    'Compliance Success Rate': 'معدل نجاح الامتثال',
    'ERP Integrations': 'تكامل ERP',
  };

  return (
    <div className="stat-card reveal" style={{ transitionDelay: `${idx * 0.12}s` }}>
      <div className="text-4xl font-black mb-1 tabular-nums" style={{ color: 'var(--corp-blue)' }}>
        {val}{stat.suffix}
      </div>
      <div className="font-bold text-base mb-2" style={{ color: 'var(--text-primary)' }}>{isAr ? arLabels[stat.label] || stat.label : stat.label}</div>
      <div className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{stat.desc}</div>
    </div>
  );
}

export default function AboutUs() {
  const { lang } = useApp();
  const [inView, setInView] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const isAr = lang === 'ar';

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.2 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 lg:py-28" style={{ background: 'var(--bg-section-alt)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <div className="text-center mb-16 reveal">
          <span className="badge-blue mb-4">{isAr ? 'عن SCAISYS' : 'About SCAISYS'}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-5" style={{ color: 'var(--text-primary)' }}>
            {isAr ? 'من نحن' : 'Who We Are'}
          </h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {isAr
              ? 'شركة تقنية مقرها في الإمارات متخصصة في تنفيذ الفواتير الإلكترونية بدعم الذكاء الاصطناعي، والتكامل مع أنظمة ERP، والامتثال الآلي، وخدمات التحول الرقمي للمؤسسات في منطقة الخليج.'
              : 'SCAISYS is a UAE-based technology company specializing in AI-powered e-invoice implementation, ERP integration, compliance automation, and digital transformation services for enterprises across the GCC region.'
            }
          </p>
        </div>

        {/* About grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="reveal-left">
            <h3 className="text-2xl font-bold mb-5" style={{ color: 'var(--text-primary)' }}>
              {isAr ? 'الشريك الموثوق للامتثال في مؤسسات دول الخليج' : 'The Trusted Compliance Partner for GCC Enterprises'}
            </h3>
            <div className="space-y-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              <p>
                {isAr
                  ? 'تم تأسيسها في الإمارات، تجمع SCAISYS بين خبرة تنظيمية عميقة، وخبرة تكنولوجيا المؤسسات، وقدرات الذكاء الاصطناعي الحديثة لحل التحدي المعقد للامتثال للفاتورة الإلكترونية في جميع أنحاء منطقة الخليج.'
                  : 'Founded in the UAE, SCAISYS brings together deep regulatory expertise, enterprise technology experience, and cutting-edge AI capabilities to solve the complex challenge of e-invoice compliance across the GCC.'
                }
              </p>
              <p>
                {isAr
                  ? 'نخدم الشركات الكبرى والمشاريع الصغيرة والمتوسطة والمنظمات ذات الصلة بالحكومة وبائعي ERP والمدمجين - مما يوفر التنفيذات الأسرع والأكثر فعالية من حيث التكلفة والأكثر موثوقية من الطرق التقليدية.'
                  : 'We serve large corporates, SMEs, government-linked organizations, ERP vendors, and system integrators — delivering implementations that are faster, more cost-effective, and more reliable than traditional approaches.'
                }
              </p>
              <p>
                {isAr
                  ? 'تقلل فرق التنفيذ المعززة بالذكاء الاصطناعي لدينا جداول النشر بنسبة تصل إلى 40٪ مع الحفاظ على معدلات نجاح الامتثال بنسبة 99٪+ عبر الإمارات والمملكة العربية السعودية وسنغافورة والأسواق الأخرى.'
                  : 'Our AI-augmented implementation teams reduce deployment timelines by up to 40% while maintaining 99%+ compliance success rates across UAE, Saudi Arabia, Singapore, and other markets.'
                }
              </p>
            </div>
            <ul className="mt-6 space-y-3">
              {[
                { en: 'UAE FTA and Saudi ZATCA Phase 2 certified implementation', ar: 'تنفيذ معتمد من قبل FTA الإمارات والمرحلة 2 من ZATCA السعودية' },
                { en: 'PEPPOL Access Point accredited partner', ar: 'شريك معتمد لنقطة الوصول PEPPOL' },
                { en: 'ISO 27001 certified data security', ar: 'أمان البيانات معتمد ISO 27001' },
                { en: 'Multilingual support: English & Arabic', ar: 'الدعم متعدد اللغات: الإنجليزية والعربية' },
              ].map(item => (
                <li key={item.en} className="flex items-start gap-3">
                  <CheckCircle size={18} style={{ color: 'var(--corp-blue)' }} className="shrink-0 mt-0.5" />
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{isAr ? item.ar : item.en}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Mission / Vision / Values cards */}
          <div className="space-y-4 reveal-right">
            <div className="corp-card p-6">
              <div className="flex items-start gap-4">
                <div className="icon-box-blue">
                  <Target size={22} style={{ color: 'var(--corp-blue)' }} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>{isAr ? 'مهمتنا' : 'Our Mission'}</h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {isAr
                      ? 'جعل الامتثال للفاتورة الإلكترونية سهلاً وبأسعار معقولة وموثوقاً لكل الشركات في منطقة الخليج من خلال أتمتة تعمل بالذكاء الاصطناعي ودعم التنفيذ من قبل الخبراء.'
                      : 'To make e-invoice compliance effortless, affordable, and reliable for every business in the GCC region through AI-powered automation and expert implementation support.'
                    }
                  </p>
                </div>
              </div>
            </div>
            <div className="corp-card p-6">
              <div className="flex items-start gap-4">
                <div className="icon-box-blue">
                  <Eye size={22} style={{ color: 'var(--corp-blue)' }} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>{isAr ? 'رؤيتنا' : 'Our Vision'}</h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {isAr
                      ? 'أن نكون شريك الامتثال والتحول الرقمي الرائد المدعوم بالذكاء الاصطناعي لمؤسسات دول الخليج - مع وضع المعايير لأنظمة فواتير إلكترونية ذكية وقابلة للتوسع وجاهزة للمستقبل.'
                      : 'To be the leading AI-powered compliance and digital transformation partner for GCC enterprises — setting the standard for intelligent, scalable, and future-ready e-invoice ecosystems.'
                    }
                  </p>
                </div>
              </div>
            </div>
            <div className="corp-card p-6">
              <div className="flex items-start gap-4">
                <div className="icon-box-blue">
                  <Heart size={22} style={{ color: 'var(--corp-blue)' }} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>{isAr ? 'قيمنا' : 'Our Values'}</h4>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-1">
                    {VALUES.map(v => {
                      const arTitles: Record<string, string> = {
                        'Client Success First': 'نجاح العميل أولاً',
                        'Innovation-Driven': 'مبتكرون',
                        'Trusted Expertise': 'خبرة موثوقة',
                        'Transparent Delivery': 'تسليم شفاف',
                      };
                      return (
                        <span key={v.title} className="text-xs font-semibold" style={{ color: 'var(--corp-blue)' }}>• {isAr ? arTitles[v.title] || v.title : v.title}</span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated stats */}
        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS.map((s, i) => (
            <StatCard key={s.label} stat={s} idx={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
