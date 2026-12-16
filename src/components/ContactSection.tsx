import { useEffect, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  AlertCircle,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/tilingData';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  location: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    location: '',
    service: preselectedService || SERVICES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusNote, setStatusNote] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const cleanPhone = values.phone.replace(/[\s\-()]/g, '');
    if (!cleanPhone || !/^\+?\d{9,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief description of your tiling project.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('submitting');
    setStatusNote('');

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

    try {
      if (accessKey && accessKey.trim().length > 0) {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey.trim(),
            subject: `New Free Quote Request from ${values.name} — G.D Tiling`,
            from_name: 'G.D Tiling Website',
            name: values.name.trim(),
            phone: values.phone.trim(),
            email: values.email.trim(),
            location: values.location.trim() || 'South Wales',
            service: values.service,
            message: values.message.trim(),
          }),
        });

        const data = (await response.json()) as { success?: boolean; message?: string };
        if (!response.ok || !data.success) {
          throw new Error(data.message || 'Unable to submit enquiry.');
        }
      }

      setStatus('success');
      setStatusNote(
        `Thank you, ${values.name.trim()}. Your free quote enquiry has been recorded for Gerwyn Davies.`
      );
    } catch {
      setStatus('error');
      setStatusNote(
        'We could not send your enquiry automatically right now. Please use WhatsApp, phone, or email below to reach Gerwyn directly.'
      );
    }
  };

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(`Free Tiling Quote Request — ${values.service}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\nArea: ${
        values.location || 'South Wales'
      }\nService: ${values.service}\n\nProject Details:\n${values.message}`
    );
    return `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappLink = () => {
    const text = encodeURIComponent(
      `Hello Gerwyn, my name is ${values.name || 'a homeowner'}. I'd like a free quote for ${
        values.service
      } in ${values.location || 'South Wales'}. Details: ${values.message}`
    );
    return `https://wa.me/447916146781?text=${text}`;
  };

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FFFFFF] py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Contact & Service Area */}
          <motion.div {...revealProps} className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-[#83661F]">
              Free No-Obligation Quotes
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display font-bold text-[#171717] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-balance"
            >
              Discuss Your Project With Gerwyn Davies
            </h2>
            <p className="mt-4 text-base text-[#686868] leading-relaxed">
              Every project begins with an honest site visit, clear advice on preparation and
              materials, and a free written quotation with no obligation.
            </p>

            {/* Direct Contact Methods */}
            <div className="mt-8 space-y-4">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-4 p-4 bg-[#F5F3ED] border border-[#E5E1D8] hover:border-[#C5A34A] transition-colors duration-150"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 bg-[#171717] text-[#C5A34A] shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-[#686868]">
                    Call Directly
                  </span>
                  <span className="block text-base font-semibold text-[#171717] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-[#F5F3ED] border border-[#E5E1D8] hover:border-[#C5A34A] transition-colors duration-150"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 bg-[#171717] text-[#C5A34A] shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-[#686868]">
                    Message or Send Photos on WhatsApp
                  </span>
                  <span className="block text-base font-semibold text-[#171717] tabular-nums">
                    {BUSINESS_INFO.phoneDisplay}
                  </span>
                </div>
              </a>

              <a
                href={BUSINESS_INFO.emailHref}
                className="flex items-center gap-4 p-4 bg-[#F5F3ED] border border-[#E5E1D8] hover:border-[#C5A34A] transition-colors duration-150"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 bg-[#171717] text-[#C5A34A] shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-[#686868]">Email</span>
                  <span className="block text-base font-semibold text-[#171717]">
                    {BUSINESS_INFO.email}
                  </span>
                </div>
              </a>
            </div>

            {/* South Wales & Pontypridd / RCT Coverage */}
            <div className="mt-8 pt-7 border-t border-[#E5E1D8]">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#171717]">
                <MapPin className="w-4 h-4 text-[#83661F] shrink-0" aria-hidden="true" />
                <span>South Wales, Pontypridd &amp; RCT Service Area</span>
              </div>
              <p className="mt-2 text-sm text-[#686868] leading-relaxed">
                Serving Pontypridd, Rhondda Cynon Taf (RCT), and surrounding towns across South
                Wales:
              </p>
              <p className="mt-2 text-xs text-[#686868] leading-relaxed">
                {BUSINESS_INFO.serviceAreas.join(' · ')}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Enquiry Form */}
          <motion.div
            {...revealProps}
            className="lg:col-span-7 bg-[#F5F3ED] border border-[#E5E1D8] p-6 sm:p-10"
          >
            <div className="pb-6 border-b border-[#DFDBD0]">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#171717]">
                Request Your Free Quote
              </h3>
              <p className="mt-1.5 text-sm text-[#686868]">
                Tell us about your wall or floor tiling project and we will arrange a convenient
                visit or call back.
              </p>
            </div>

            {status === 'success' ? (
              <div
                role="status"
                className="mt-8 bg-[#FFFFFF] border border-[#E5E1D8] p-7 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#171717] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-2xl font-bold text-[#171717]">
                      Enquiry Received
                    </h4>
                    <p className="mt-1 text-sm text-[#686868] leading-relaxed">{statusNote}</p>
                  </div>
                </div>

                {!import.meta.env.VITE_WEB3FORMS_ACCESS_KEY && (
                  <p className="text-xs text-[#686868] pt-2 border-t border-[#F0EDE6]">
                    Want an immediate response? Send your pre-filled project details straight to
                    Gerwyn via WhatsApp or your email app:
                  </p>
                )}

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={buildWhatsappLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#C5A34A] text-[#171717] hover:bg-[#B4933E] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={buildMailtoLink()}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#171717] text-[#FFFFFF] hover:bg-[#2E2E2E] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setValues({
                        name: '',
                        phone: '',
                        email: '',
                        location: '',
                        service: SERVICES[0].title,
                        message: '',
                      });
                    }}
                    className="px-4 py-2.5 text-sm font-medium text-[#686868] hover:text-[#171717] transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 p-4 bg-[#FFFFFF] border border-[#171717] text-sm text-[#171717]"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p>{statusNote}</p>
                      <div className="mt-2 flex gap-4">
                        <a href={buildWhatsappLink()} className="font-semibold underline">
                          Open WhatsApp
                        </a>
                        <a href={buildMailtoLink()} className="font-semibold underline">
                          Open Email
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-medium text-[#171717] mb-1.5"
                    >
                      Your Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => setValues({ ...values, name: e.target.value })}
                      placeholder="e.g. Sarah Evans"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#D8D3C8] text-sm text-[#171717] placeholder:text-[#9A9A9A] focus:border-[#171717] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-[#9B2C2C]">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-medium text-[#171717] mb-1.5"
                    >
                      Phone Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => setValues({ ...values, phone: e.target.value })}
                      placeholder="e.g. 07700 900123"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#D8D3C8] text-sm text-[#171717] placeholder:text-[#9A9A9A] focus:border-[#171717] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-[#9B2C2C]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="quote-email"
                      className="block text-sm font-medium text-[#171717] mb-1.5"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="quote-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => setValues({ ...values, email: e.target.value })}
                      placeholder="you@example.co.uk"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#D8D3C8] text-sm text-[#171717] placeholder:text-[#9A9A9A] focus:border-[#171717] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-[#9B2C2C]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-location"
                      className="block text-sm font-medium text-[#171717] mb-1.5"
                    >
                      Town / Postcode
                    </label>
                    <input
                      id="quote-location"
                      name="location"
                      type="text"
                      value={values.location}
                      onChange={(e) => setValues({ ...values, location: e.target.value })}
                      placeholder="e.g. Pontypridd, CF37"
                      className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#D8D3C8] text-sm text-[#171717] placeholder:text-[#9A9A9A] focus:border-[#171717] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-service"
                    className="block text-sm font-medium text-[#171717] mb-1.5"
                  >
                    Type of Tiling Work
                  </label>
                  <select
                    id="quote-service"
                    name="service"
                    value={values.service}
                    onChange={(e) => setValues({ ...values, service: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#D8D3C8] text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    {preselectedService &&
                      !SERVICES.some((service) => service.title === preselectedService) && (
                        <option value={preselectedService}>{preselectedService}</option>
                      )}
                    <option value="Other / General Wall & Floor Tiling">
                      Other / General Wall &amp; Floor Tiling
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quote-details"
                    className="block text-sm font-medium text-[#171717] mb-1.5"
                  >
                    Project Details <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="quote-details"
                    name="message"
                    rows={4}
                    required
                    value={values.message}
                    onChange={(e) => setValues({ ...values, message: e.target.value })}
                    placeholder="Approximate room size, tile type (if chosen), and ideal timeframe..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#D8D3C8] text-sm text-[#171717] placeholder:text-[#9A9A9A] focus:border-[#171717] focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-[#9B2C2C]">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold bg-[#C5A34A] text-[#171717] hover:bg-[#B4933E] disabled:opacity-60 transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {status === 'submitting' ? 'Sending Request...' : 'Request Your Free Quote'}
                    </span>
                  </button>

                  <span className="text-xs text-[#686868]">
                    Free quotes · Direct response from Gerwyn Davies
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
