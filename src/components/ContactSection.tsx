import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, CheckCircle, Loader2, Globe } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useApp } from '../lib/context';

const COUNTRIES = [
  'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Bahrain', 'Oman',
  'Singapore', 'United Kingdom', 'United States', 'India', 'Other',
];

interface FormState {
  full_name: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  message: string;
}

export default function ContactSection() {
  const { lang } = useApp();
  const isAr = lang === 'ar';
  const [form, setForm] = useState<FormState>({
    full_name: '', company: '', email: '', phone: '', country: '', message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { error: err } = await supabase.from('contact_submissions').insert([{ ...form }]);
      if (err) throw err;
      setSuccess(true);
      setForm({ full_name: '', company: '', email: '', phone: '', country: '', message: '' });
      setTimeout(() => setSuccess(false), 6000);
    } catch (err: any) {
      setError(err.message || 'Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28" style={{ background: 'var(--bg-page)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="badge-blue mb-4">{isAr ? 'اتصل بنا' : 'Contact Us'}</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-5" style={{ color: 'var(--text-primary)' }}>
            {isAr ? 'تواصل مع خبرائنا' : 'Get in Touch with Our Experts'}
          </h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {isAr
              ? 'سواء كنت بحاجة إلى تقييم الامتثال أو دعم التنفيذ أو تريد استكشاف كيفية تحول SCAISYS لعمليات الفاتورة الإلكترونية لديك - فريقنا جاهز للمساعدة.'
              : 'Whether you need a compliance assessment, implementation support, or want to explore how SCAISYS can transform your e-invoice operations — our team is ready to help.'
            }
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">

          {/* Left: Contact info */}
          <div className="lg:col-span-2 space-y-5 reveal-left">

            {/* Direct contact cards */}
            <a href="mailto:afrozwalile@gmail.com"
              className="corp-card p-5 flex items-center gap-4 group" style={{ borderColor: 'var(--card-border)' }}>
              <div className="icon-box-blue group-hover:scale-110 transition-transform shrink-0">
                <Mail size={20} style={{ color: 'var(--corp-blue)' }} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-faint)' }}>{isAr ? 'راسلنا بالبريد' : 'Email Us'}</p>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>afrozwalile@gmail.com</p>
              </div>
            </a>

            <a href="tel:+971556553467"
              className="corp-card p-5 flex items-center gap-4 group" style={{ borderColor: 'var(--card-border)' }}>
              <div className="icon-box-blue group-hover:scale-110 transition-transform shrink-0">
                <Phone size={20} style={{ color: 'var(--corp-blue)' }} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-faint)' }}>{isAr ? 'اتصل بنا' : 'Call Us'}</p>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>+971 55 655 3467</p>
              </div>
            </a>

            <div className="corp-card p-5 flex items-center gap-4" style={{ borderColor: 'var(--card-border)' }}>
              <div className="icon-box-blue shrink-0">
                <MapPin size={20} style={{ color: 'var(--corp-blue)' }} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-faint)' }}>{isAr ? 'المقر الرئيسي' : 'Headquarters'}</p>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{isAr ? 'دبي، الإمارات العربية المتحدة' : 'Dubai, United Arab Emirates'}</p>
              </div>
            </div>

            <div className="corp-card p-5 flex items-center gap-4" style={{ borderColor: 'var(--card-border)' }}>
              <div className="icon-box-blue shrink-0">
                <Clock size={20} style={{ color: 'var(--corp-blue)' }} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-faint)' }}>{isAr ? 'ساعات العمل' : 'Business Hours'}</p>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{isAr ? 'الأحد - الخميس، 9:00 صباحاً - 6:00 مساءً بتوقيت الخليج' : 'Sun–Thu, 9:00 AM – 6:00 PM GST'}</p>
              </div>
            </div>

            <div className="corp-card p-5 flex items-center gap-4" style={{ borderColor: 'var(--card-border)' }}>
              <div className="icon-box-blue shrink-0">
                <Globe size={20} style={{ color: 'var(--corp-blue)' }} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: 'var(--text-faint)' }}>{isAr ? 'التغطية' : 'Coverage'}</p>
                <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{isAr ? 'الإمارات · المملكة العربية السعودية · دول الخليج · سنغافورة' : 'UAE · Saudi Arabia · GCC · Singapore'}</p>
              </div>
            </div>

            {/* Response guarantee */}
            <div className="corp-card-blue p-5 rounded-xl">
              <h4 className="font-bold text-sm mb-2" style={{ color: 'var(--corp-blue)' }}>{isAr ? 'التزام الاستجابة لدينا' : 'Our Response Commitment'}</h4>
              <ul className="space-y-1.5">
                {[
                  { en: 'Initial response within 4 business hours', ar: 'الرد الأولي خلال 4 ساعات عمل' },
                  { en: 'Compliance assessment within 48 hours', ar: 'تقييم الامتثال خلال 48 ساعة' },
                  { en: 'Dedicated implementation consultant assigned', ar: 'استشاري التنفيذ المخصص المعين' },
                ].map(item => (
                  <li key={item.en} className="flex items-start gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <CheckCircle size={13} style={{ color: 'var(--corp-blue)' }} className="shrink-0 mt-0.5" />
                    {isAr ? item.ar : item.en}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Form */}
          <div id="contact-form" className="lg:col-span-3 reveal-right">
            {success ? (
              <div className="corp-card p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 border border-green-200 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h4 className="font-bold text-xl mb-3" style={{ color: 'var(--text-primary)' }}>{isAr ? 'تم إرسال الرسالة بنجاح!' : 'Message Sent Successfully!'}</h4>
                <p className="text-sm max-w-sm mx-auto leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {isAr
                    ? 'شكراً لتواصلك معنا. سيقوم فريقنا بمراجعة استفسارك والرد خلال 4 ساعات عمل.'
                    : 'Thank you for reaching out. Our team will review your inquiry and respond within 4 business hours.'
                  }
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="corp-card p-7 space-y-5">
                <h3 className="text-lg font-bold mb-1 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                  <span className="w-1.5 h-6 rounded-full inline-block" style={{ background: 'var(--corp-blue)' }} />
                  {isAr ? 'أرسل لنا رسالة' : 'Send Us a Message'}
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{isAr ? 'الاسم الكامل *' : 'Full Name *'}</label>
                    <input
                      name="full_name"
                      value={form.full_name}
                      onChange={handleChange}
                      required
                      placeholder={isAr ? 'اسمك الكامل' : 'Your full name'}
                      className="corp-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{isAr ? 'الشركة *' : 'Company *'}</label>
                    <input
                      name="company"
                      value={form.company}
                      onChange={handleChange}
                      required
                      placeholder={isAr ? 'اسم شركتك' : 'Your company name'}
                      className="corp-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{isAr ? 'عنوان البريد الإلكتروني *' : 'Email Address *'}</label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="you@company.com"
                      className="corp-input"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{isAr ? 'رقم الهاتف' : 'Phone Number'}</label>
                    <input
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+971 55 000 0000"
                      className="corp-input"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{isAr ? 'الدولة *' : 'Country *'}</label>
                    <select
                      name="country"
                      value={form.country}
                      onChange={handleChange}
                      required
                      className="corp-input appearance-none"
                    >
                      <option value="">{isAr ? 'اختر دولتك' : 'Select your country'}</option>
                      {COUNTRIES.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{isAr ? 'الرسالة *' : 'Message *'}</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder={isAr ? 'أخبرنا عن احتياجات الامتثال الخاصة بك للفاتورة الإلكترونية وما إلى ذلك...' : 'Tell us about your e-invoice compliance needs, current ERP system, and timeline...'}
                    className="corp-input resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-600 text-sm bg-red-50 border border-red-100 rounded-lg px-4 py-3">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary justify-center py-3.5 text-base"
                >
                  {loading
                    ? <><Loader2 size={18} className="animate-spin" /> {isAr ? 'جاري الإرسال...' : 'Sending...'}</>
                    : isAr ? 'إرسال الرسالة' : 'Send Message'}
                </button>

                <p className="text-xs text-center" style={{ color: 'var(--text-faint)' }}>
                  {isAr ? 'تم حماية معلوماتك ولن يتم مشاركتها مع أطراف ثالثة.' : 'Your information is protected and will never be shared with third parties.'}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
