import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { buildWhatsAppUrl, clinicConfig } from '../config/clinicConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { EmergencyNotice } from '../components/EmergencyNotice';
import { validateIndianPhone, validateOptionalEmail } from '../utils/validation';

interface ContactResult {
  referenceNumber: string;
  isDemoMode: boolean;
  message: string;
}

export function ContactPage() {
  usePageMeta({
    title: 'Contact Clinic & Location',
    description:
      'Contact our cardiology clinic for appointment enquiries, consultation hours, phone number, email, WhatsApp assistance, and directions.',
  });

  const { clinic } = clinicConfig;
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactResult, setContactResult] = useState<ContactResult | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errs.fullName = 'Please enter your name.';
    }
    if (!validateIndianPhone(phone)) {
      errs.phone = 'Enter a valid 10-digit Indian phone number.';
    }
    if (!validateOptionalEmail(email)) {
      errs.email = 'Please enter a valid email address or leave blank.';
    }
    if (message.trim().length < 6) {
      errs.message = 'Please enter your enquiry message (at least 6 characters).';
    }

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setSubmitError('Please review the highlighted fields before sending.');
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(data.error || 'Could not send enquiry. Please try again.');
        return;
      }

      setContactResult(data as ContactResult);
      setFullName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setSubmitError('Network error while sending your enquiry. Please call the clinic directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappContactUrl = buildWhatsAppUrl(
    `Hello ${clinic.name}, I have an enquiry regarding cardiology consultation.`
  );

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-white border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#159A9C]">Clinic Location &amp; Desk</p>
            <h1 className="font-['Manrope'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#102B46] text-balance">
              Contact {clinic.name}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#243447]/85">
              Reach our reception desk for non-urgent enquiries, consultation schedules, or
              diagnostic test availability.
            </p>
          </div>
          <EmergencyNotice />
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Clinic Details & Map Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#159A9C]">Clinic Information</p>
                <h2 className="font-['Manrope'] text-2xl font-bold text-[#102B46] mt-1">
                  {clinic.name}
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#243447]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#159A9C] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#102B46]">Address</p>
                    <p className="mt-0.5">{clinic.addressLine1}</p>
                    <p>{clinic.addressLine2}</p>
                    <a
                      href={clinic.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-2 font-semibold text-[#159A9C] hover:text-[#102B46] underline underline-offset-4"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                  <Phone className="w-4 h-4 text-[#159A9C] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#102B46]">Phone</p>
                    <a
                      href={`tel:${clinic.phoneHref}`}
                      className="mt-0.5 inline-block hover:text-[#159A9C] tabular-nums"
                    >
                      {clinic.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                  <Mail className="w-4 h-4 text-[#159A9C] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#102B46]">Email</p>
                    <a
                      href={`mailto:${clinic.email}`}
                      className="mt-0.5 inline-block hover:text-[#159A9C] break-all"
                    >
                      {clinic.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-slate-100">
                  <Clock className="w-4 h-4 text-[#159A9C] shrink-0 mt-1" aria-hidden="true" />
                  <div className="space-y-2 w-full">
                    <p className="font-semibold text-[#102B46]">Consultation Hours</p>
                    {clinic.timings.map((slot) => (
                      <div key={slot.days}>
                        <p className="font-medium text-[#102B46]">{slot.days}</p>
                        <p className="text-xs text-slate-600">{slot.hours}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2.5">
                <a
                  href={whatsappContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#159A9C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#128385] transition-colors"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <Link
                  to="/book-appointment"
                  className="min-h-[44px] w-full inline-flex items-center justify-center rounded-lg border border-[#102B46] px-5 py-2.5 text-sm font-semibold text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors"
                >
                  Go to Appointment Request Form
                </Link>
              </div>
            </div>

            {/* Clinic Map Location Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-['Manrope'] text-base font-bold text-[#102B46]">
                  Clinic Directions
                </h3>
                <MapPin className="w-4 h-4 text-[#159A9C]" aria-hidden="true" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Update the clinic coordinates or Google Maps share link in{' '}
                <code className="text-[#102B46] font-medium">clinicConfig.ts</code> to display
                your verified clinic pin.
              </p>
              <a
                href={clinic.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#DCEEF5]/60 px-4 py-2.5 text-sm font-semibold text-[#102B46] hover:bg-[#DCEEF5] transition-colors"
              >
                <span>Open Directions in Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact / Appointment Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 space-y-6">
              <div>
                <h2 className="font-['Manrope'] text-2xl font-bold text-[#102B46]">
                  Send an Enquiry
                </h2>
                <p className="mt-1 text-sm text-[#243447]/80">
                  Have a question about consultation timings, diagnostic preparation, or follow-up
                  scheduling? Send us a message below.
                </p>
              </div>

              {contactResult && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#159A9C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-[#102B46]">
                        Enquiry Submitted · Ref: {contactResult.referenceNumber}
                      </p>
                      <p className="text-sm text-[#243447]">{contactResult.message}</p>
                    </div>
                  </div>
                  {contactResult.isDemoMode && (
                    <p className="text-xs text-slate-600 flex items-start gap-2 pt-2 border-t border-slate-200">
                      <Info className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
                      <span>
                        Demo Intake Mode: No external email/CRM webhook is connected yet. For an
                        immediate response, please use the WhatsApp button or call the clinic.
                      </span>
                    </p>
                  )}
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contactName"
                    className="block text-sm font-semibold text-[#102B46] mb-1.5"
                  >
                    Your Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name"
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contactPhone"
                      className="block text-sm font-semibold text-[#102B46] mb-1.5"
                    >
                      Phone Number (India) <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contactPhone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(fieldErrors.phone)}
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] tabular-nums focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contactEmail"
                      className="block text-sm font-semibold text-[#102B46] mb-1.5"
                    >
                      Email Address{' '}
                      <span className="text-xs font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="contactEmail"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contactMessage"
                    className="block text-sm font-semibold text-[#102B46] mb-1.5"
                  >
                    Message / Enquiry <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="contactMessage"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your non-urgent enquiry regarding consultation or clinic timings."
                    aria-invalid={Boolean(fieldErrors.message)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-600">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#102B46] px-6 py-3 text-sm font-semibold text-white hover:bg-[#159A9C] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send Enquiry</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
