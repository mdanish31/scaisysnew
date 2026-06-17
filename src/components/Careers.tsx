import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { CheckCircle, Upload, Loader2, MapPin, Clock, Users, TrendingUp, Heart, Award } from 'lucide-react';
import { useApp } from '../lib/context';

const OPEN_POSITIONS = [
  { title: 'Senior E-Invoice Implementation Consultant', dept: 'Delivery', type: 'Full-time', location: 'Dubai, UAE', exp: '5+ years' },
  { title: 'SAP Integration Engineer', dept: 'Technology', type: 'Full-time', location: 'Dubai, UAE / Remote', exp: '4+ years' },
  { title: 'ZATCA Compliance Specialist', dept: 'Compliance', type: 'Full-time', location: 'Riyadh, Saudi Arabia', exp: '3+ years' },
  { title: 'AI/ML Engineer – Tax Automation', dept: 'Technology', type: 'Full-time', location: 'Dubai, UAE', exp: '3+ years' },
  { title: 'Business Development Manager – GCC', dept: 'Sales', type: 'Full-time', location: 'Dubai, UAE', exp: '5+ years' },
  { title: 'ERP Integration Analyst', dept: 'Technology', type: 'Full-time', location: 'Dubai, UAE / Hybrid', exp: '2+ years' },
];

const WHY_JOIN = [
  { icon: TrendingUp, title: 'High-Growth Market', desc: 'Be part of the fastest-growing compliance technology sector in the GCC.' },
  { icon: Award, title: 'Recognized Expertise', desc: 'Work with UAE, Saudi Arabia, and PEPPOL certified compliance professionals.' },
  { icon: Users, title: 'Collaborative Culture', desc: 'A diverse, inclusive team committed to learning and growing together.' },
  { icon: Heart, title: 'Purpose-Driven Work', desc: 'Help businesses navigate complex regulations and achieve compliance with confidence.' },
];

interface FormState {
  full_name: string;
  email: string;
  phone: string;
  position: string;
  cover_message: string;
}

export default function Careers() {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [form, setForm] = useState<FormState>({ full_name: '', email: '', phone: '', position: '', cover_message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [selectedPosition, setSelectedPosition] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleApply = (position: string) => {
    setSelectedPosition(position);
    setForm(prev => ({ ...prev, position }));
    document.getElementById('career-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { error: err } = await supabase.from('career_applications').insert([{ ...form }]);
      if (err) throw err;
      setSuccess(true);
      setForm({ full_name: '', email: '', phone: '', position: '', cover_message: '' });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err: any) {
      setError(err.message || 'Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const arWhyJoin: Record<string, { title: string; desc: string }> = {
    'High-Growth Market': { title: 'سوق سريع النمو', desc: 'كن جزءاً من أسرع قطاع تكنولوجيا امتثال نمواً في منطقة الخليج.' },
    'Recognized Expertise': { title: 'خبرة معترف بها', desc: 'العمل مع متخصصي الامتثال المعتمدين من الإمارات والمملكة العربية السعودية و PEPPOL.' },
    'Collaborative Culture': { title: 'ثقافة تعاونية', desc: 'فريق متنوع وشامل ملتزم بالتعلم والنمو معاً.' },
    'Purpose-Driven Work': { title: 'عمل موجه بالهدف', desc: 'ساعد الشركات على التنقل عبر الأنظمة المعقدة وتحقيق الامتثال بثقة.' },
  };

  return (
    <section id="careers" className="py-20 lg:py-28" style={{ background: 'var(--bg-section-alt)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="badge-blue mb-4">{isAr ? 'الوظائف' : 'Careers'}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-5" style={{ color: 'var(--text-primary)' }}>
            {isAr ? 'انضم إلى فريق SCAISYS' : 'Join the SCAISYS Team'}
          </h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {isAr
              ? 'بناء مسيرتك المهنية في تقاطع الذكاء الاصطناعي وتكنولوجيا الامتثال والتحول الرقمي للمؤسسات - مع إحدى أكثر شركات حلول الفاتورة الإلكترونية ابتكاراً في منطقة الخليج.'
              : 'Build your career at the intersection of AI, compliance technology, and enterprise digital transformation — with one of the GCC\'s most innovative e-invoice solutions companies.'
            }
          </p>
        </div>

        {/* Why join */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16">
          {WHY_JOIN.map((item, i) => {
            const Icon = item.icon;
            const arItem = arWhyJoin[item.title];
            return (
              <div key={item.title} className="corp-card p-6 text-center reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="icon-box-blue mx-auto mb-4">
                  <Icon size={22} style={{ color: 'var(--corp-blue)' }} />
                </div>
                <h4 className="font-bold text-sm mb-2" style={{ color: 'var(--text-primary)' }}>{isAr ? arItem.title : item.title}</h4>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>{isAr ? arItem.desc : item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Open positions */}
          <div className="reveal-left">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <span className="w-1.5 h-6 rounded-full inline-block" style={{ background: 'var(--corp-blue)' }} />
              {isAr ? 'الوظائف المتاحة' : 'Open Positions'}
            </h3>
            <div className="space-y-3">
              {OPEN_POSITIONS.map(pos => (
                <div key={pos.title} className="corp-card p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-1.5" style={{ color: 'var(--text-primary)' }}>{pos.title}</h4>
                      <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
                        <span className="flex items-center gap-1"><MapPin size={11} />{pos.location}</span>
                        <span className="flex items-center gap-1"><Clock size={11} />{pos.type}</span>
                        <span className="flex items-center gap-1"><Award size={11} />{pos.exp}</span>
                        <span className="badge-blue py-0.5 px-2">{pos.dept}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleApply(pos.title)}
                      className="btn-primary text-xs py-2 px-4 shrink-0"
                    >
                      {isAr ? 'قدّم' : 'Apply'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm" style={{ color: 'var(--text-muted)' }}>
              {isAr ? 'لا ترى دوراً يطابق؟ ' : 'Don\'t see a matching role? '}
              <button
                onClick={() => handleApply('General Application')}
                className="font-semibold hover:underline" style={{ color: 'var(--corp-blue)' }}
              >
                {isAr ? 'أرسل طلب عام' : 'Send a general application'}
              </button>
            </p>
          </div>

          {/* Application form */}
          <div id="career-form" className="reveal-right">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <span className="w-1.5 h-6 rounded-full inline-block" style={{ background: 'var(--corp-blue)' }} />
              {isAr ? 'قدّم الآن' : 'Apply Now'}
              {selectedPosition && (
                <span className="text-sm font-normal ml-1" style={{ color: 'var(--text-muted)' }}>— {selectedPosition}</span>
              )}
            </h3>

            {success ? (
              <div className="corp-card p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 border border-green-200 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>{isAr ? 'تم إرسال الطلب!' : 'Application Submitted!'}</h4>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{isAr ? 'شكراً لاهتمامك. سيقوم فريق الموارد البشرية لدينا بمراجعة طلبك والتواصل معك في غضون 5 أيام عمل.' : 'Thank you for your interest. Our HR team will review your application and contact you within 5 business days.'}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="corp-card p-6 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{isAr ? 'الاسم الكامل *' : 'Full Name *'}</label>
                    <input name="full_name" value={form.full_name} onChange={handleChange} required placeholder={isAr ? 'اسمك الكامل' : 'Your full name'} className="corp-input" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{isAr ? 'عنوان البريد الإلكتروني *' : 'Email Address *'}</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@company.com" className="corp-input" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{isAr ? 'رقم الهاتف' : 'Phone Number'}</label>
                    <input name="phone" type="tel" value={form.phone} onChange={handleChange} placeholder="+971 55 000 0000" className="corp-input" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{isAr ? 'الوظيفة المتقدم لها *' : 'Position Applying For *'}</label>
                    <select name="position" value={form.position} onChange={handleChange} required className="corp-input appearance-none">
                      <option value="">{isAr ? 'اختر وظيفة' : 'Select a position'}</option>
                      {OPEN_POSITIONS.map(p => (
                        <option key={p.title} value={p.title}>{p.title}</option>
                      ))}
                      <option value="General Application">{isAr ? 'طلب عام' : 'General Application'}</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{isAr ? 'رسالة التغطية' : 'Cover Message'}</label>
                  <textarea name="cover_message" value={form.cover_message} onChange={handleChange} rows={4} placeholder={isAr ? 'أخبرنا عن نفسك ولماذا تود الانضمام إلى SCAISYS...' : 'Tell us about yourself and why you\'d like to join SCAISYS...'} className="corp-input resize-none" />
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl border" style={{ background: 'var(--bg-page)', borderColor: 'var(--card-border)' }}>
                  <Upload size={18} style={{ color: 'var(--corp-blue)' }} className="shrink-0" />
                  <div>
                    <p className="text-xs font-semibold" style={{ color: 'var(--corp-blue)' }}>{isAr ? 'السيرة الذاتية / CV' : 'Resume / CV'}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{isAr ? 'يرجى إرسال سيرتك الذاتية إلى ' : 'Please email your CV to '}<a href="mailto:afrozwalile@gmail.com" className="font-medium hover:underline" style={{ color: 'var(--corp-blue)' }}>afrozwalile@gmail.com</a>{isAr ? ' مع اسمك والوظيفة كموضوع.' : ' with your name and position as the subject.'}</p>
                  </div>
                </div>
                {error && <p className="text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg px-4 py-3">{error}</p>}
                <button type="submit" disabled={loading} className="w-full btn-primary justify-center py-3">
                  {loading ? <><Loader2 size={16} className="animate-spin" /> {isAr ? 'جاري الإرسال...' : 'Submitting...'}</> : isAr ? 'إرسال الطلب' : 'Submit Application'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
