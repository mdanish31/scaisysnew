import { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, FileText, Cpu, Shield, BarChart3, Layers, Settings } from 'lucide-react';
import { useApp } from '../lib/context';

interface HeroProps {
  onNavigate: (section: string) => void;
}

const SLIDES = [
  {
    id: 1,
    title: 'E-Invoice Implementation',
    titleAr: 'تطبيق الفاتورة الإلكترونية',
    description: 'End-to-end e-invoice implementation for UAE FTA and Saudi Arabia ZATCA Phase 2 compliance — delivered faster with AI-augmented teams.',
    descAr: 'تطبيق متكامل للفواتير الإلكترونية لضمان الامتثال لمتطلبات هيئة الزكاة والجمارك السعودية والهيئة الاتحادية للضرائب الإماراتية.',
    cta: 'Learn More',
    ctaSection: 'services',
    icon: FileText,
    color: '#1e3a8a',
    bg: 'from-blue-50 to-white',
    tag: 'UAE & GCC',
  },
  {
    id: 2,
    title: 'ERP Integration Services',
    titleAr: 'خدمات تكامل أنظمة ERP',
    description: 'Seamless ERP integration with SAP, Oracle, Microsoft Dynamics, Odoo and all major platforms — pre-built connectors, rapid deployment.',
    descAr: 'تكامل سلس مع أنظمة SAP وOracle وMicrosoft Dynamics وOdoo وجميع المنصات الرئيسية.',
    cta: 'Explore Solutions',
    ctaSection: 'services',
    icon: Layers,
    color: '#0f766e',
    bg: 'from-teal-50 to-white',
    tag: 'All ERP Platforms',
  },
  {
    id: 3,
    title: 'Compliance Automation',
    titleAr: 'أتمتة الامتثال',
    description: 'AI-powered compliance monitoring that auto-updates as regulations change across UAE, Saudi Arabia, Singapore, and GCC countries.',
    descAr: 'مراقبة الامتثال بالذكاء الاصطناعي مع التحديث التلقائي عند تغيير اللوائح.',
    cta: 'View Services',
    ctaSection: 'services',
    icon: Shield,
    color: '#0369a1',
    bg: 'from-sky-50 to-white',
    tag: 'ZATCA · FTA · PEPPOL',
  },
  {
    id: 4,
    title: 'AI Advisory Services',
    titleAr: 'خدمات الاستشارات بالذكاء الاصطناعي',
    description: 'Strategic AI advisory to modernize your finance and tax operations — from invoice validation to predictive compliance monitoring.',
    descAr: 'استشارات استراتيجية بالذكاء الاصطناعي لتحديث عمليات المالية والضرائب.',
    cta: 'Discover AI Solutions',
    ctaSection: 'ai-advisor',
    icon: Cpu,
    color: '#6d28d9',
    bg: 'from-violet-50 to-white',
    tag: 'AI-Powered',
  },
  {
    id: 5,
    title: 'Digital Transformation Consulting',
    titleAr: 'استشارات التحول الرقمي',
    description: 'End-to-end digital transformation advisory for finance, tax, and supply chain operations across UAE and GCC enterprise clients.',
    descAr: 'استشارات التحول الرقمي الشامل لعمليات المالية والضرائب وسلاسل التوريد.',
    cta: 'Get Started',
    ctaSection: 'contact',
    icon: BarChart3,
    color: '#b8860b',
    bg: 'from-amber-50 to-white',
    tag: 'Enterprise',
  },
  {
    id: 6,
    title: 'Managed Implementation Services',
    titleAr: 'خدمات التطبيق المُدار',
    description: 'Fully managed e-invoice and ERP implementation — our AI-augmented teams deliver your project on time, within budget, with zero compliance gaps.',
    descAr: 'خدمات تطبيق مُدارة بالكامل مع ضمان الامتثال وتسليم المشروع في الوقت المحدد.',
    cta: 'Talk to Our Team',
    ctaSection: 'contact',
    icon: Settings,
    color: '#065f46',
    bg: 'from-emerald-50 to-white',
    tag: 'Fully Managed',
  },
];

export default function Hero({ onNavigate }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const { lang } = useApp();

  const goTo = useCallback((idx: number) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveSlide(idx);
      setAnimating(false);
    }, 350);
  }, [animating]);

  const next = () => goTo((activeSlide + 1) % SLIDES.length);
  const prev = () => goTo((activeSlide - 1 + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const t = setInterval(next, 5000);
    return () => clearInterval(t);
  }, [activeSlide]);

  const slide = SLIDES[activeSlide];
  const SlideIcon = slide.icon;

  const isAr = lang === 'ar';

  return (
    <section id="hero" className="relative pt-20 overflow-hidden" style={{ background: 'var(--bg-page)' }}>
      {/* Top accent bar */}
      <div className="h-1 bg-gradient-to-r from-[#1e3a8a] via-[#2563eb] to-[#1e3a8a]" />

      {/* Hero header — logo + name + tagline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10">
        <div className="flex flex-col items-center text-center">
          <img
            src="/WhatsApp_Image_2026-05-22_at_6.49.22_PM-removebg-preview.png"
            alt="SCAISYS"
            className="h-28 sm:h-36 lg:h-44 w-auto object-contain mb-6"
            style={{ maxWidth: '380px' }}
          />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3" style={{ color: 'var(--text-primary)' }}>
            SCAISYS
          </h1>
          <p className="text-base sm:text-lg font-semibold tracking-wide uppercase mb-2" style={{ color: 'var(--corp-blue)' }}>
            {isAr ? 'أنظمة ذكاء أتمتة سلسلة التوريد' : 'Supply Chain Automation Intelligence Systems'}
          </p>
          <p className="text-base sm:text-lg max-w-2xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {isAr
              ? 'حلول الفاتورة الإلكترونية والامتثال وتكامل أنظمة ERP المدعومة بالذكاء الاصطناعي لمنطقة دول الخليج'
              : 'AI-Powered E-Invoice, Compliance & ERP Integration Solutions for the GCC Region'}
          </p>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            {(isAr
              ? ['متوافق مع هيئة الضرائب الإماراتية', 'جاهز للمرحلة الثانية ZATCA', 'معتمد PEPPOL', 'ISO 27001']
              : ['UAE FTA Compliant', 'ZATCA Phase 2 Ready', 'PEPPOL Certified', 'ISO 27001']
            ).map(tag => (
              <span key={tag} className="badge-blue">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Carousel */}
      <div style={{ borderTop: '1px solid var(--card-border)' }}>
        <div className={`transition-all duration-350 ${animating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
          style={{ transition: 'opacity 0.35s ease, transform 0.35s ease' }}>
          <div style={{ background: 'var(--bg-section-alt)', borderBottom: '1px solid var(--card-border)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
              <div className="grid lg:grid-cols-2 gap-12 items-center">

                {/* Left content */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="badge-blue">{slide.tag}</span>
                    <span className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>{activeSlide + 1} / {SLIDES.length}</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5" style={{ color: 'var(--text-primary)' }}>
                    {isAr ? slide.titleAr : slide.title}
                  </h2>
                  <p className="text-base sm:text-lg leading-relaxed mb-8 max-w-lg" style={{ color: 'var(--text-secondary)' }}>
                    {isAr ? slide.descAr : slide.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => onNavigate(slide.ctaSection)}
                      className="btn-primary"
                      style={{ background: slide.color }}
                    >
                      {isAr ? 'اعرف المزيد' : slide.cta} <ArrowRight size={16} />
                    </button>
                    <button onClick={() => onNavigate('contact')} className="btn-secondary">
                      {isAr ? 'احصل على استشارة مجانية' : 'Get a Free Consultation'}
                    </button>
                  </div>
                </div>

                {/* Right visual */}
                <div className="flex items-center justify-center">
                  <div className="relative">
                    <div
                      className="w-64 h-64 sm:w-80 sm:h-80 rounded-3xl flex items-center justify-center shadow-xl"
                      style={{ background: `linear-gradient(135deg, ${slide.color}15, ${slide.color}30)`, border: `2px solid ${slide.color}25` }}
                    >
                      <SlideIcon size={96} style={{ color: slide.color, opacity: 0.85 }} strokeWidth={1.2} />
                    </div>
                    {/* Floating label */}
                    <div
                      className="absolute -bottom-4 -right-4 rounded-xl shadow-lg border px-5 py-3"
                      style={{ background: 'var(--bg-card)', borderColor: 'var(--card-border)' }}
                    >
                      <p className="text-xs font-medium" style={{ color: 'var(--text-faint)' }}>{isAr ? 'مدعوم بـ' : 'Powered by'}</p>
                      <p className="text-sm font-bold" style={{ color: 'var(--corp-blue)' }}>{isAr ? 'الذكاء الاصطناعي والأتمتة' : 'AI + Automation'}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel controls */}
        <div style={{ background: 'var(--bg-page)', borderBottom: '1px solid var(--card-border)' }}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {SLIDES.map((s, i) => (
                <button key={s.id} onClick={() => goTo(i)} className="transition-all duration-300" aria-label={`Go to slide ${i + 1}`}>
                  <div
                    className="h-1.5 rounded-full transition-all duration-300"
                    style={{ width: i === activeSlide ? '32px' : '8px', background: i === activeSlide ? 'var(--corp-blue)' : 'var(--card-border)' }}
                  />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                className="w-9 h-9 rounded-lg border flex items-center justify-center transition-all"
                style={{ borderColor: 'var(--card-border)', color: 'var(--text-muted)', background: 'var(--bg-card)' }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-9 h-9 rounded-lg border flex items-center justify-center transition-all"
                style={{ borderColor: 'var(--card-border)', color: 'var(--text-muted)', background: 'var(--bg-card)' }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Slide tabs */}
        <div style={{ background: 'var(--bg-subtle)', borderBottom: '1px solid var(--card-border)' }} className="overflow-x-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex gap-1 py-3 min-w-max">
              {SLIDES.map((s, i) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.id}
                    onClick={() => goTo(i)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200"
                    style={{
                      background: i === activeSlide ? 'var(--bg-card)' : 'transparent',
                      border: i === activeSlide ? `1px solid var(--card-border)` : '1px solid transparent',
                      color: i === activeSlide ? 'var(--corp-blue)' : 'var(--text-muted)',
                      boxShadow: i === activeSlide ? '0 1px 4px rgba(0,0,0,0.06)' : 'none',
                    }}
                  >
                    <Icon size={14} style={{ color: i === activeSlide ? slide.color : 'var(--text-muted)' }} />
                    {isAr ? s.titleAr : s.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
