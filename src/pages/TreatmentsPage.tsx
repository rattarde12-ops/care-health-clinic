import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, CheckCircle2 } from 'lucide-react';
import { treatmentsData } from '../data/treatments';
import { usePageMeta } from '../hooks/usePageMeta';
import { EmergencyNotice } from '../components/EmergencyNotice';
import { TreatmentIcon } from '../components/TreatmentIcon';

export function TreatmentsPage() {
  usePageMeta({
    title: 'Cardiac Treatments & Conditions Evaluated',
    description:
      'Patient-friendly guides to preventive cardiology, coronary artery disease, hypertension, heart failure, arrhythmia, cholesterol management, and recovery care.',
  });

  const [selectedSlug, setSelectedSlug] = useState<string>('all');

  const visibleTreatments =
    selectedSlug === 'all'
      ? treatmentsData
      : treatmentsData.filter((item) => item.slug === selectedSlug);

  return (
    <div className="bg-[#F8FAFC]">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#159A9C]">Patient Care &amp; Conditions</p>
            <h1 className="font-['Manrope'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#102B46] text-balance">
              Cardiac Specialities &amp; Treatment Approaches
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#243447]/85">
              Understand common heart conditions, warning symptoms, how a cardiologist evaluates
              them, and evidence-based care options. Information on this page is educational and
              does not replace an individual medical consultation.
            </p>
          </div>

          <EmergencyNotice />

          {/* Interactive Condition Filter Bar */}
          <div className="pt-2">
            <p className="text-xs font-medium text-slate-500 mb-2.5">
              Filter by cardiac speciality
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter treatments">
              <button
                type="button"
                onClick={() => setSelectedSlug('all')}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  selectedSlug === 'all'
                    ? 'bg-[#102B46] text-white'
                    : 'bg-[#F8FAFC] border border-slate-200 text-[#243447] hover:border-[#102B46]'
                }`}
              >
                All Services (10)
              </button>
              {treatmentsData.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedSlug(t.slug)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    selectedSlug === t.slug
                      ? 'bg-[#102B46] text-white'
                      : 'bg-[#F8FAFC] border border-slate-200 text-[#243447] hover:border-[#102B46]'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Condition Guides */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {visibleTreatments.map((treatment) => (
            <article
              key={treatment.id}
              id={treatment.slug}
              className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 space-y-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-lg bg-[#DCEEF5] text-[#159A9C] flex items-center justify-center shrink-0 mt-0.5">
                    <TreatmentIcon name={treatment.icon} className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#159A9C] tabular-nums">
                      Service {treatment.id}
                    </p>
                    <h2 className="font-['Manrope'] text-2xl sm:text-3xl font-bold text-[#102B46]">
                      {treatment.name}
                    </h2>
                  </div>
                </div>
                <Link
                  to={`/book-appointment?reason=${encodeURIComponent(treatment.name)}`}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#102B46] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#159A9C] transition-colors whitespace-nowrap shrink-0"
                >
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Request Consultation</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="font-['Manrope'] text-base font-bold text-[#102B46]">
                      What is the condition?
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#243447]/90">
                      {treatment.whatIsIt}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-['Manrope'] text-base font-bold text-[#102B46]">
                      Common symptoms
                    </h3>
                    <ul className="space-y-2">
                      {treatment.commonSymptoms.map((sym, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#243447]/90"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#159A9C] shrink-0 mt-2"
                            aria-hidden="true"
                          />
                          <span>{sym}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-['Manrope'] text-base font-bold text-[#102B46]">
                      Why early evaluation matters
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#243447]/90">
                      {treatment.whyEarlyEvaluationMatters}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="font-['Manrope'] text-base font-bold text-[#102B46]">
                      How a cardiologist evaluates the condition
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#243447]/90">
                      {treatment.howEvaluated}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-['Manrope'] text-base font-bold text-[#102B46]">
                      Available treatment approaches
                    </h3>
                    <ul className="space-y-2">
                      {treatment.treatmentApproaches.map((approach, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#243447]/90"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{approach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4 space-y-1.5">
                    <h3 className="font-['Manrope'] text-sm font-bold text-[#102B46]">
                      When to seek medical attention
                    </h3>
                    <p className="text-sm leading-relaxed text-[#243447]/90">
                      {treatment.whenToSeekAttention}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
