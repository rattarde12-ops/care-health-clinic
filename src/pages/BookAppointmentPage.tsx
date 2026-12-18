import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  Loader2,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { buildWhatsAppUrl, clinicConfig } from '../config/clinicConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { EmergencyNotice } from '../components/EmergencyNotice';
import {
  getTodayLocalIsoDate,
  validateIndianPhone,
  validateOptionalEmail,
} from '../utils/validation';

interface AppointmentFormState {
  fullName: string;
  phone: string;
  email: string;
  age: string;
  preferredDate: string;
  preferredTimeSlot: string;
  consultationType: string;
  visitType: 'First Visit' | 'Follow-up';
  reason: string;
}

interface BookingResponse {
  referenceNumber: string;
  status: 'pending_confirmation';
  isDemoMode: boolean;
  submittedAt: string;
  summary: {
    fullName: string;
    phone: string;
    preferredDate: string;
    preferredTimeSlot: string;
    consultationType: string;
    visitType: string;
  };
  message: string;
}

export function BookAppointmentPage() {
  usePageMeta({
    title: 'Book Cardiology Appointment Request',
    description:
      'Submit an online cardiology appointment request, select your preferred consultation slot, or enquire via WhatsApp with our heart clinic team.',
  });

  const [searchParams] = useSearchParams();
  const initialReason = searchParams.get('reason') ?? '';
  const todayIso = getTodayLocalIsoDate();

  const [form, setForm] = useState<AppointmentFormState>({
    fullName: '',
    phone: '',
    email: '',
    age: '',
    preferredDate: '',
    preferredTimeSlot: clinicConfig.booking.timeSlots[0] ?? '',
    consultationType: clinicConfig.booking.consultationTypes[0] ?? 'General Cardiology Consultation',
    visitType: 'First Visit',
    reason: initialReason ? `Consultation regarding ${initialReason}` : '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [bookingResult, setBookingResult] = useState<BookingResponse | null>(null);

  const validateClientForm = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errs.fullName = 'Please enter the patient’s full name.';
    }
    if (!validateIndianPhone(form.phone)) {
      errs.phone = 'Enter a valid 10-digit Indian mobile number (e.g., 98765 43210).';
    }
    if (!validateOptionalEmail(form.email)) {
      errs.email = 'Please enter a valid email address or leave blank.';
    }
    const ageNum = Number(form.age);
    if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
      errs.age = 'Please enter a valid age between 1 and 120.';
    }
    if (!form.preferredDate || form.preferredDate < todayIso) {
      errs.preferredDate = 'Please select today or a future appointment date.';
    }
    if (!form.preferredTimeSlot) {
      errs.preferredTimeSlot = 'Please select a preferred time slot.';
    }
    if (form.reason.trim().length < 4) {
      errs.reason = 'Please briefly describe the reason for your visit.';
    }
    return errs;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    const clientErrors = validateClientForm();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setSubmitError('Please review the highlighted fields before submitting.');
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          age: Number(form.age),
          preferredDate: form.preferredDate,
          preferredTimeSlot: form.preferredTimeSlot,
          consultationType: form.consultationType,
          visitType: form.visitType,
          reason: form.reason.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }
        setSubmitError(data.error || 'Unable to submit appointment request. Please try again.');
        return;
      }

      setBookingResult(data as BookingResponse);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setSubmitError(
        'Network error while submitting your request. Please check your connection or call the clinic directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForNewRequest = () => {
    setBookingResult(null);
    setFieldErrors({});
    setSubmitError('');
    setForm((prev) => ({
      ...prev,
      fullName: '',
      phone: '',
      email: '',
      age: '',
      preferredDate: '',
      reason: '',
    }));
  };

  const quickWhatsAppEnquiryUrl = buildWhatsAppUrl(
    `Hello ${clinicConfig.clinic.name}, I would like to enquire about an appointment with ${clinicConfig.doctor.fullName}.`
  );

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-white border-b border-slate-200/80 py-10 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#159A9C]">Appointment Scheduling</p>
            <h1 className="font-['Manrope'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#102B46] text-balance">
              Request a Cardiology Appointment
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#243447]/85">
              Submit your preferred date and consultation details below. Appointments are finalized
              only after our clinic desk confirms slot availability with you.
            </p>
          </div>
          <EmergencyNotice />
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Main Booking Form or Confirmation Screen */}
          <div className="lg:col-span-8">
            {bookingResult ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6"
              >
                <div className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-lg bg-[#DCEEF5] text-[#159A9C] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-[#159A9C]">
                      Request Received · Pending Clinic Confirmation
                    </p>
                    <h2 className="font-['Manrope'] text-2xl sm:text-3xl font-bold text-[#102B46]">
                      Appointment Request Submitted
                    </h2>
                    <p className="text-sm sm:text-base text-[#243447]/85 leading-relaxed">
                      {bookingResult.message}
                    </p>
                  </div>
                </div>

                {bookingResult.isDemoMode && (
                  <div className="rounded-lg border border-slate-200 bg-[#DCEEF5]/40 p-4 text-sm text-[#243447] flex items-start gap-3">
                    <Info className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
                    <p>
                      <strong>Demo Intake Mode:</strong> This environment is not yet connected to
                      the clinic’s live scheduling system. To notify the reception desk immediately,
                      use the WhatsApp button below or call{' '}
                      <span className="font-semibold tabular-nums">
                        {clinicConfig.clinic.phoneDisplay}
                      </span>
                      .
                    </p>
                  </div>
                )}

                <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
                    <div>
                      <p className="text-xs font-medium text-slate-500">Reference Number</p>
                      <p className="font-['Manrope'] text-xl font-bold text-[#102B46] tabular-nums">
                        {bookingResult.referenceNumber}
                      </p>
                    </div>
                    <p className="text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-3 py-1.5 self-start sm:self-auto">
                      Status: Pending Clinic Verification
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Patient Name</dt>
                      <dd className="font-semibold text-[#102B46] mt-0.5">
                        {bookingResult.summary.fullName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Phone Number</dt>
                      <dd className="font-semibold text-[#102B46] mt-0.5 tabular-nums">
                        {bookingResult.summary.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Preferred Date</dt>
                      <dd className="font-semibold text-[#102B46] mt-0.5 tabular-nums">
                        {bookingResult.summary.preferredDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Preferred Time Slot</dt>
                      <dd className="font-semibold text-[#102B46] mt-0.5 tabular-nums">
                        {bookingResult.summary.preferredTimeSlot}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Consultation Type</dt>
                      <dd className="font-medium text-[#243447] mt-0.5">
                        {bookingResult.summary.consultationType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Visit Category</dt>
                      <dd className="font-medium text-[#243447] mt-0.5">
                        {bookingResult.summary.visitType}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${clinicConfig.clinic.name}, I submitted an appointment request (Ref: ${bookingResult.referenceNumber}) for ${bookingResult.summary.preferredDate} (${bookingResult.summary.preferredTimeSlot}) for ${bookingResult.summary.fullName}. Please confirm slot availability.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-[#159A9C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#128385] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    <span>Share Request on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleResetForNewRequest}
                    className="min-h-[44px] inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#102B46] hover:border-[#102B46] transition-colors"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 space-y-6"
              >
                <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h2 className="font-['Manrope'] text-2xl font-bold text-[#102B46]">
                      Patient &amp; Slot Details
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                      Fields marked with <span className="text-red-600 font-semibold">*</span> are
                      required.
                    </p>
                  </div>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-[#102B46] mb-1.5"
                    >
                      Patient Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Enter patient's full name"
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      aria-describedby={fieldErrors.fullName ? 'fullName-err' : undefined}
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                    />
                    {fieldErrors.fullName && (
                      <p id="fullName-err" className="mt-1.5 text-xs font-medium text-red-600">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-[#102B46] mb-1.5"
                    >
                      Phone Number (India) <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? 'phone-err' : undefined}
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] tabular-nums focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                    />
                    {fieldErrors.phone && (
                      <p id="phone-err" className="mt-1.5 text-xs font-medium text-red-600">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-[#102B46] mb-1.5"
                    >
                      Email Address <span className="text-xs font-normal text-slate-500">(Optional)</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'email-err' : undefined}
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                    />
                    {fieldErrors.email && (
                      <p id="email-err" className="mt-1.5 text-xs font-medium text-red-600">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  {/* Age */}
                  <div>
                    <label
                      htmlFor="age"
                      className="block text-sm font-semibold text-[#102B46] mb-1.5"
                    >
                      Age (Years) <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="age"
                      name="age"
                      type="number"
                      min={1}
                      max={120}
                      required
                      value={form.age}
                      onChange={(e) => setForm({ ...form, age: e.target.value })}
                      placeholder="e.g., 52"
                      aria-invalid={Boolean(fieldErrors.age)}
                      aria-describedby={fieldErrors.age ? 'age-err' : undefined}
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] tabular-nums focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                    />
                    {fieldErrors.age && (
                      <p id="age-err" className="mt-1.5 text-xs font-medium text-red-600">
                        {fieldErrors.age}
                      </p>
                    )}
                  </div>

                  {/* First Visit / Follow-up */}
                  <div>
                    <span className="block text-sm font-semibold text-[#102B46] mb-1.5">
                      Visit Category <span className="text-red-600">*</span>
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Visit category"
                      className="grid grid-cols-2 gap-2"
                    >
                      {(['First Visit', 'Follow-up'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={form.visitType === option}
                          onClick={() => setForm({ ...form, visitType: option })}
                          className={`min-h-[44px] rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                            form.visitType === option
                              ? 'border-[#102B46] bg-[#102B46] text-white'
                              : 'border-slate-300 bg-white text-[#243447] hover:border-[#102B46]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Preferred Date */}
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-sm font-semibold text-[#102B46] mb-1.5"
                    >
                      Preferred Appointment Date <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      min={todayIso}
                      required
                      value={form.preferredDate}
                      onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                      aria-invalid={Boolean(fieldErrors.preferredDate)}
                      aria-describedby={fieldErrors.preferredDate ? 'date-err' : undefined}
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] tabular-nums focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                    />
                    {fieldErrors.preferredDate && (
                      <p id="date-err" className="mt-1.5 text-xs font-medium text-red-600">
                        {fieldErrors.preferredDate}
                      </p>
                    )}
                  </div>

                  {/* Preferred Time Slot */}
                  <div>
                    <label
                      htmlFor="preferredTimeSlot"
                      className="block text-sm font-semibold text-[#102B46] mb-1.5"
                    >
                      Preferred Time Slot <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="preferredTimeSlot"
                      name="preferredTimeSlot"
                      required
                      value={form.preferredTimeSlot}
                      onChange={(e) => setForm({ ...form, preferredTimeSlot: e.target.value })}
                      aria-invalid={Boolean(fieldErrors.preferredTimeSlot)}
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                    >
                      {clinicConfig.booking.timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Consultation Type */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="consultationType"
                      className="block text-sm font-semibold text-[#102B46] mb-1.5"
                    >
                      Consultation Type <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="consultationType"
                      name="consultationType"
                      required
                      value={form.consultationType}
                      onChange={(e) => setForm({ ...form, consultationType: e.target.value })}
                      className="w-full min-h-[44px] rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                    >
                      {clinicConfig.booking.consultationTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Reason for Visit */}
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="reason"
                      className="block text-sm font-semibold text-[#102B46] mb-1.5"
                    >
                      Reason for Visit <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="reason"
                      name="reason"
                      rows={4}
                      required
                      value={form.reason}
                      onChange={(e) => setForm({ ...form, reason: e.target.value })}
                      placeholder="Briefly share your symptoms, health check-up need, or follow-up details (avoid sharing sensitive documents here)."
                      aria-invalid={Boolean(fieldErrors.reason)}
                      aria-describedby={fieldErrors.reason ? 'reason-err' : undefined}
                      className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#243447] focus:border-[#159A9C] focus:outline-2 focus:outline-[#159A9C]/25"
                    />
                    {fieldErrors.reason && (
                      <p id="reason-err" className="mt-1.5 text-xs font-medium text-red-600">
                        {fieldErrors.reason}
                      </p>
                    )}
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 flex items-start gap-3 text-xs text-[#243447]/85">
                  <ShieldCheck className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">
                    <strong>Privacy &amp; Confirmation Notice:</strong> Patient details are
                    transmitted securely over the server API and are never saved to browser local
                    storage. Submitting this form sends a request—your slot is confirmed only after
                    clinic verification.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#102B46] px-6 py-3 text-sm font-semibold text-white hover:bg-[#159A9C] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Submitting Request...</span>
                      </>
                    ) : (
                      <>
                        <Calendar className="w-4 h-4" aria-hidden="true" />
                        <span>Submit Appointment Request</span>
                      </>
                    )}
                  </button>

                  <a
                    href={quickWhatsAppEnquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#102B46] hover:border-[#159A9C] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#159A9C]" aria-hidden="true" />
                    <span>Enquire via WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right Sidebar: Timings, Direct Contact & Preparation */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-['Manrope'] text-lg font-bold text-[#102B46]">
                Consultation Timings
              </h2>
              <ul className="space-y-3 text-sm">
                {clinicConfig.clinic.timings.map((item) => (
                  <li key={item.days} className="pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                    <p className="font-semibold text-[#102B46] flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#159A9C]" aria-hidden="true" />
                      <span>{item.days}</span>
                    </p>
                    <p className="text-[#243447]/85 mt-1 pl-6">{item.hours}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-['Manrope'] text-lg font-bold text-[#102B46]">
                Direct Clinic Desk
              </h2>
              <p className="text-sm text-[#243447]/85 leading-relaxed">
                Prefer speaking with our coordinator or checking same-day ECG / 2D Echo test
                availability?
              </p>
              <div className="space-y-2.5">
                <a
                  href={`tel:${clinicConfig.clinic.phoneHref}`}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#102B46] hover:border-[#102B46] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#159A9C]" aria-hidden="true" />
                  <span>{clinicConfig.clinic.phoneDisplay}</span>
                </a>
                <a
                  href={quickWhatsAppEnquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#DCEEF5]/70 px-4 py-2.5 text-sm font-semibold text-[#102B46] hover:bg-[#DCEEF5] transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-[#159A9C]" aria-hidden="true" />
                  <span>WhatsApp Appointment Desk</span>
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h2 className="font-['Manrope'] text-lg font-bold text-[#102B46]">
                Preparing for Your Visit
              </h2>
              <p className="text-sm text-[#243447]/85 leading-relaxed">
                Bring prior ECGs, Echo reports, recent blood work, and your current medications list.
              </p>
              <Link
                to="/patient-resources"
                className="inline-block text-sm font-semibold text-[#159A9C] hover:text-[#102B46] underline underline-offset-4"
              >
                View First Visit Checklist
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
