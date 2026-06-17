import { CheckCircle, Cpu, FileSearch, AlertTriangle, Zap, RefreshCw, ArrowRight } from 'lucide-react';
import { useApp } from '../lib/context';

const CAPABILITIES = [
  {
    icon: FileSearch,
    title: 'Intelligent Invoice Validation',
    color: '#1e3a8a',
    desc: 'AI scans every invoice field against country-specific regulatory rules before submission — catching errors that would cause rejections, penalties, or compliance failures.',
    bullets: ['99.4% error detection accuracy', 'Real-time pre-submission validation', 'Country-specific rule engine'],
  },
  {
    icon: Cpu,
    title: 'AI-Powered ERP Mapping',
    color: '#0f766e',
    desc: 'Machine learning automatically maps your ERP data fields to the required e-invoice format — eliminating manual configuration and reducing integration time by up to 60%.',
    bullets: ['Automated field mapping', 'Multi-ERP compatibility', '60% faster integration setup'],
  },
  {
    icon: RefreshCw,
    title: 'Automated Compliance Updates',
    color: '#0369a1',
    desc: 'Our AI monitors regulatory portals across UAE, Saudi Arabia, Singapore, and GCC countries — automatically updating compliance rules when regulations change.',
    bullets: ['24/7 regulatory monitoring', 'Zero manual rule updates', 'Proactive change notifications'],
  },
  {
    icon: AlertTriangle,
    title: 'Predictive Risk Monitoring',
    color: '#b8860b',
    desc: 'Predictive models trained on millions of invoice submissions identify high-risk transactions before they become compliance failures — enabling proactive remediation.',
    bullets: ['97% prediction accuracy', 'Risk scoring per invoice', 'Early warning alerts'],
  },
  {
    icon: Zap,
    title: 'Process Automation',
    color: '#6d28d9',
    desc: 'End-to-end workflow automation from invoice creation to authority submission — removing manual touchpoints, reducing costs, and accelerating approval cycles.',
    bullets: ['Straight-through processing', '80% reduction in manual effort', 'Automated error recovery'],
  },
  {
    icon: CheckCircle,
    title: 'Compliance Intelligence Reports',
    color: '#065f46',
    desc: 'AI-generated compliance dashboards and reports give finance teams real-time visibility into invoice status, compliance rates, and pending actions across all jurisdictions.',
    bullets: ['Real-time compliance dashboard', 'Jurisdiction-level reporting', 'Exportable audit trails'],
  },
];

export default function AIAdvisor() {
  const { lang } = useApp();
  const isAr = lang === 'ar';

  return (
    <section id="ai-advisor" className="py-20 lg:py-28" style={{ background: 'var(--bg-page)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="badge-blue mb-4">{isAr ? 'الاستشارة بالذكاء الاصطناعي' : 'AI Advisory'}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-5" style={{ color: 'var(--text-primary)' }}>
            {isAr ? 'كيف يحوّل الذكاء الاصطناعي امتثال الفاتورة الإلكترونية' : 'How AI Transforms E-Invoice Compliance'}
          </h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {isAr
              ? 'تدمج SCAISYS الذكاء الاصطناعي في دورة حياة الفاتورة الإلكترونية بأكملها - من التحقق الأولي من البيانات إلى المراقبة المستمرة للامتثال - مما يوفر دقة وسرعة وموثوقية لم تشهد من قبل.'
              : 'SCAISYS embeds artificial intelligence throughout the entire e-invoice lifecycle — from initial data validation to ongoing compliance monitoring — delivering unprecedented accuracy, speed, and reliability.'
            }
          </p>
        </div>

        {/* Top highlight banner */}
        <div className="grid md:grid-cols-3 gap-5 mb-14 reveal">
          {[
            { value: '40%', label: 'Faster Implementation', sub: 'vs. traditional approach' },
            { value: '99%', label: 'Compliance Success Rate', sub: 'first-time compliance' },
            { value: '80%', label: 'Less Manual Effort', sub: 'through AI automation' },
          ].map(m => (
            <div key={m.label} className="corp-card-blue p-6 text-center rounded-2xl">
              <div className="text-4xl font-black mb-1" style={{ color: 'var(--corp-blue)' }}>{m.value}</div>
              <div className="font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{m.label}</div>
              <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Capabilities grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap, i) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.title}
                className="corp-card p-6 flex flex-col reveal group"
                style={{ transitionDelay: `${(i % 3) * 0.1}s` }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ background: `${cap.color}12`, border: `1px solid ${cap.color}20` }}
                >
                  <Icon size={22} style={{ color: cap.color }} />
                </div>
                <h3 className="font-bold text-base mb-2" style={{ color: 'var(--text-primary)' }}>{cap.title}</h3>
                <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--text-muted)' }}>{cap.desc}</p>
                <ul className="space-y-1.5">
                  {cap.bullets.map(b => (
                    <li key={b} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <CheckCircle size={13} style={{ color: cap.color }} className="shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* How it works strip */}
        <div className="mt-16 rounded-2xl border p-8 md:p-10 reveal" style={{ background: 'var(--bg-section-alt)', borderColor: 'var(--card-border)' }}>
          <h3 className="text-xl font-bold mb-8 text-center" style={{ color: 'var(--text-primary)' }}>{isAr ? 'كيف يعمل الذكاء الاصطناعي في SCAISYS' : 'How SCAISYS AI Works'}</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { step: '01', label: isAr ? 'تم إنشاء الفاتورة' : 'Invoice Generated', desc: isAr ? 'يقوم نظام ERP الخاص بك بإنشاء فاتورة' : 'Your ERP creates an invoice' },
              { step: '02', label: isAr ? 'التحقق من الذكاء الاصطناعي' : 'AI Validation', desc: isAr ? 'محرك القواعد يتحقق من جميع الحقول' : 'Rules engine validates all fields' },
              { step: '03', label: isAr ? 'تحويل الصيغة' : 'Format Transform', desc: isAr ? 'الذكاء الاصطناعي يخطط لـ XML/JSON المطلوبة' : 'AI maps to required XML/JSON' },
              { step: '04', label: isAr ? 'تقديم السلطة' : 'Authority Submit', desc: isAr ? 'تم الإرسال إلى FTA/ZATCA في الوقت الفعلي' : 'Sent to FTA/ZATCA in real time' },
              { step: '05', label: isAr ? 'المقاصة والتأكيد' : 'Clearance & Confirm', desc: isAr ? 'تم المقاصة والتخزين مع سجل التدقيق' : 'Cleared and stored with audit trail' },
            ].map((s, i) => (
              <div key={s.step} className="text-center relative">
                <div className="w-10 h-10 rounded-full text-white text-sm font-black flex items-center justify-center mx-auto mb-3" style={{ background: 'var(--corp-blue)' }}>
                  {s.step}
                </div>
                <p className="font-semibold text-xs mb-1" style={{ color: 'var(--text-primary)' }}>{s.label}</p>
                <p className="text-xs" style={{ color: 'var(--text-faint)' }}>{s.desc}</p>
                {i < 4 && (
                  <div className="hidden md:block absolute top-5 left-[calc(50%+20px)] right-0 h-px border-t border-dashed" style={{ borderColor: 'var(--card-border)' }} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-10 text-center reveal">
          <p className="mb-5" style={{ color: 'var(--text-secondary)' }}>
            {isAr ? 'هل أنت مستعد لرؤية كيف يحول الامتثال المدعوم بالذكاء الاصطناعي عمليات الفاتورة الإلكترونية الخاصة بك؟' : 'Ready to see how AI-powered compliance transforms your e-invoice operations?'}
          </p>
          <a
            href="#contact"
            onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="btn-primary inline-flex"
          >
            {isAr ? 'طلب عرض توضيحي للذكاء الاصطناعي' : 'Request an AI Demo'} <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
