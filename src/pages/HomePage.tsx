import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Info,
  PhoneCall,
  Stethoscope,
} from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { treatmentsData } from '../data/treatments';
import { diagnosticsData } from '../data/diagnostics';
import {
  faqItems,
  patientJourneySteps,
  sampleTestimonials,
  whyChooseItems,
} from '../data/clinicContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { ResilientImage } from '../components/ResilientImage';
import { TreatmentIcon } from '../components/TreatmentIcon';

export function HomePage() {
  usePageMeta({
    title: 'Expert Cardiology & Preventive Heart Care',
    description:
      'Comprehensive cardiac care focused on early diagnosis, preventive heart health, non-invasive diagnostics, and personalized treatment plans.',
  });

  const [openFaqId, setOpenFaqId] = useState<string>(faqItems[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? '' : id));
  };

  return (
    <div>
      {/* B. Hero Section */}
      <section className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-sm font-semibold tracking-wide text-[#159A9C] mb-3">
                {clinicConfig.clinic.tagline}
              </p>

              <h1 className="font-['Manrope'] text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.12] text-[#102B46] text-balance max-w-2xl">
                Expert Heart Care. Personal Attention. Better Living.
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#243447]/85 max-w-xl">
                Comprehensive cardiac care focused on early diagnosis, preventive heart health, and
                personalized treatment for every patient.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/book-appointment"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#102B46] px-6 py-3 text-sm font-semibold text-white hover:bg-[#159A9C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159A9C]"
                >
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Book an Appointment</span>
                </Link>
                <Link
                  to="/treatments"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#102B46] hover:border-[#102B46] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159A9C]"
                >
                  <span>Explore Cardiac Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-10 pt-7 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  'Experienced Cardiology Care',
                  'Patient-Centred Approach',
                  'Comprehensive Heart Evaluation',
                ].map((indicator) => (
                  <div key={indicator} className="flex items-center gap-2.5 text-sm font-medium text-[#102B46]">
                    <span className="w-5 h-5 rounded-md bg-[#DCEEF5] text-[#159A9C] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{indicator}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full min-h-[300px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200/80 bg-[#F8FAFC] shadow-sm">
                <ResilientImage
                  src={clinicConfig.images.heroConsultation}
                  alt={`${clinicConfig.doctor.fullName}, consultant cardiologist seated at consultation desk`}
                  fallbackLabel="Cardiology Consultation Room"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. About the Doctor Preview */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-4">
              <div className="aspect-[3/4] max-w-sm mx-auto lg:max-w-none rounded-xl overflow-hidden border border-slate-200/80 bg-white shadow-sm">
                <ResilientImage
                  src={clinicConfig.images.doctorPortrait}
                  alt={`Portrait of ${clinicConfig.doctor.fullName}, Heart Specialist`}
                  fallbackLabel={clinicConfig.doctor.fullName}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div>
                <p className="text-sm font-semibold text-[#159A9C] mb-2">Specialist Profile</p>
                <h2 className="font-['Manrope'] text-3xl sm:text-4xl font-bold tracking-tight text-[#102B46] text-balance">
                  Meet Your Heart Specialist
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 py-5 border-y border-slate-200/90">
                <div>
                  <p className="text-xs font-medium text-slate-500">Full Name</p>
                  <p className="mt-0.5 text-base font-semibold text-[#102B46]">
                    {clinicConfig.doctor.fullName}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Qualifications</p>
                  <p className="mt-0.5 text-base font-medium text-[#243447]">
                    {clinicConfig.doctor.qualifications}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Specialization</p>
                  <p className="mt-0.5 text-base font-medium text-[#243447]">
                    {clinicConfig.doctor.specialization}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Experience</p>
                  <p className="mt-0.5 text-base font-medium text-[#243447]">
                    {clinicConfig.doctor.yearsOfExperience}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs font-medium text-slate-500">Medical Registration Details</p>
                  <p className="mt-0.5 text-sm font-medium text-[#243447]">
                    {clinicConfig.doctor.registrationDetails}
                  </p>
                </div>
              </div>

              <p className="text-base leading-relaxed text-[#243447]/90 max-w-2xl">
                {clinicConfig.doctor.shortIntro}
              </p>

              <div>
                <Link
                  to="/about-doctor"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-[#102B46] px-5 py-2.5 text-sm font-semibold text-[#102B46] hover:bg-[#102B46] hover:text-white transition-colors"
                >
                  <span>Know More About the Doctor</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Specialities & Treatments */}
      <section className="py-16 lg:py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#159A9C] mb-2">
                Clinical Scope &amp; Conditions
              </p>
              <h2 className="font-['Manrope'] text-3xl sm:text-4xl font-bold tracking-tight text-[#102B46] text-balance">
                Specialities &amp; Cardiac Care Services
              </h2>
              <p className="mt-3 text-base text-[#243447]/80 leading-relaxed">
                Structured outpatient evaluation, medical management, and preventive guidance
                across common cardiovascular conditions.
              </p>
            </div>
            <Link
              to="/treatments"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#102B46] hover:text-[#159A9C] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Detailed Treatment Guides</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatmentsData.map((item) => (
              <article
                key={item.id}
                className="group rounded-xl border border-slate-200/90 bg-[#F8FAFC]/60 hover:bg-white p-6 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="w-10 h-10 rounded-lg bg-[#DCEEF5] text-[#102B46] flex items-center justify-center shrink-0">
                      <TreatmentIcon name={item.icon} className="w-5 h-5 text-[#159A9C]" />
                    </span>
                    <span className="text-xs font-medium text-slate-400 tabular-nums">
                      {item.id}
                    </span>
                  </div>
                  <h3 className="font-['Manrope'] text-lg font-bold text-[#102B46]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#243447]/85">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-200/70">
                  <Link
                    to={`/treatments#${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#159A9C] hover:text-[#102B46] transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs text-slate-500 leading-relaxed">
            Clinical note: Outpatient consultations cover evaluation, medical therapy, and ongoing
            follow-up. Any specialized interventional or inpatient procedures, when clinically
            required, are coordinated through partner hospitals after detailed discussion.
          </p>
        </div>
      </section>

      {/* E. Diagnostic Services */}
      <section className="py-16 lg:py-20 bg-[#DCEEF5]/35 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm font-semibold text-[#159A9C]">Non-Invasive Evaluation</p>
              <h2 className="font-['Manrope'] text-3xl sm:text-4xl font-bold tracking-tight text-[#102B46] text-balance">
                Cardiac Diagnostic Services
              </h2>
              <p className="text-base leading-relaxed text-[#243447]/85">
                Accurate non-invasive testing supports timely diagnosis without guesswork. Tests
                are recommended strictly based on clinical evaluation.
              </p>

              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm aspect-[4/3]">
                <ResilientImage
                  src={clinicConfig.images.diagnosticSuite}
                  alt="Modern private cardiology diagnostic suite with ECG and echocardiography system"
                  fallbackLabel="Cardiology Diagnostic Suite"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-xl border border-slate-200/90 bg-white p-4 text-sm text-[#243447] flex items-start gap-3">
                <Info className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>Confirmation required:</strong> Test slot availability, preparation
                  instructions, and partner lab referrals must be confirmed directly with the clinic
                  desk prior to your visit.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {diagnosticsData.map((diag) => (
                <div
                  key={diag.id}
                  className="rounded-xl border border-slate-200/90 bg-white p-5 space-y-2.5"
                >
                  <p className="text-xs font-medium text-[#159A9C]">{diag.shortLabel}</p>
                  <h3 className="font-['Manrope'] text-base font-bold text-[#102B46]">
                    {diag.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#243447]/85">{diag.description}</p>
                  <p className="pt-2 border-t border-slate-100 text-xs text-slate-500">
                    {diag.availabilityNote}
                  </p>
                </div>
              ))}

              <div className="sm:col-span-2 pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/diagnostics"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-[#102B46] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#159A9C] transition-colors"
                >
                  <span>Explore Diagnostic Preparation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#102B46] hover:border-[#102B46] transition-colors"
                >
                  <span>Confirm Test Availability</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. Why Choose This Clinic? */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#159A9C] mb-2">Practice Standards</p>
            <h2 className="font-['Manrope'] text-3xl sm:text-4xl font-bold tracking-tight text-[#102B46] text-balance">
              Why Patients Trust Our Care Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {whyChooseItems.map((item) => (
              <div key={item.number} className="pt-5 border-t border-slate-200 space-y-2.5">
                <span className="text-xs font-semibold text-[#159A9C] tabular-nums">
                  {item.number}
                </span>
                <h3 className="font-['Manrope'] text-lg font-bold text-[#102B46]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#243447]/85">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Patient Journey */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-sm font-semibold text-[#159A9C]">Step-by-Step Care</p>
              <h2 className="font-['Manrope'] text-3xl sm:text-4xl font-bold tracking-tight text-[#102B46] text-balance">
                What to Expect During Your Care Journey
              </h2>
              <p className="text-base leading-relaxed text-[#243447]/85">
                From requesting an appointment to walking out with a clear, written heart care plan,
                every step is structured to reduce uncertainty.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm aspect-[16/9]">
                <ResilientImage
                  src={clinicConfig.images.preventiveConsultation}
                  alt="Cardiologist discussing heart health plan on a tablet with an adult patient"
                  fallbackLabel="Personalized Cardiac Consultation"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {patientJourneySteps.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-slate-200/90 bg-white p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#159A9C] tabular-nums">
                    Step {step.step}
                  </span>
                  <Stethoscope className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </div>
                <h3 className="font-['Manrope'] text-lg font-bold text-[#102B46]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#243447]/85">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Patient Testimonials (Sample Demonstration Content Only) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8 space-y-3">
            <p className="text-sm font-semibold text-[#159A9C]">Patient Feedback Format</p>
            <h2 className="font-['Manrope'] text-3xl sm:text-4xl font-bold tracking-tight text-[#102B46]">
              Patient Experience &amp; Testimonials
            </h2>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs sm:text-sm text-[#243447] flex items-start gap-2.5">
              <Info className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Sample Demonstration Content:</strong> Verified patient reviews are never
                published without explicit patient consent and clinic approval. The cards below are
                editable layout demonstrations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sampleTestimonials.map((item) => (
              <figure
                key={item.id}
                className="rounded-xl border border-slate-200/90 bg-[#F8FAFC]/60 p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <p className="text-xs font-medium text-slate-500">{item.label}</p>
                  <blockquote className="text-sm leading-relaxed text-[#243447]">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="pt-4 border-t border-slate-200/80">
                  <p className="text-sm font-semibold text-[#102B46]">{item.patientName}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.visitContext}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* I. FAQ Section */}
      <section id="faq" className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-sm font-semibold text-[#159A9C] mb-2">Common Questions</p>
            <h2 className="font-['Manrope'] text-3xl sm:text-4xl font-bold tracking-tight text-[#102B46]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-base text-[#243447]/80">
              Helpful guidance before your first cardiology visit or preventive heart screening.
            </p>
          </div>

          <div className="space-y-3">
            {faqItems.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      id={`faq-btn-${faq.id}`}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#159A9C]"
                    >
                      <span className="font-['Manrope'] text-base font-semibold text-[#102B46]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#159A9C] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      className="px-6 pb-5 pt-1 text-sm leading-relaxed text-[#243447]/90 border-t border-slate-100"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* J. Final CTA */}
      <section className="py-16 lg:py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#102B46] px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <h2 className="font-['Manrope'] text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Your Heart Deserves Expert Attention.
              </h2>
              <p className="text-base text-slate-200 leading-relaxed">
                Take the first step towards better heart health. Schedule a consultation with our
                cardiology team.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/book-appointment"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#159A9C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#128385] transition-colors whitespace-nowrap"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Link>
              <Link
                to="/contact"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>Contact the Clinic</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
