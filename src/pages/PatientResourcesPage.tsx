import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { patientResourcesData } from '../data/clinicContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { EmergencyNotice } from '../components/EmergencyNotice';

export function PatientResourcesPage() {
  usePageMeta({
    title: 'Patient Resources & Heart Health Preparation Guides',
    description:
      'Prepare for your cardiology appointment with checklists, blood pressure & cholesterol basics, heart-healthy habits, and emergency warning signs.',
  });

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-white border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#159A9C]">Patient Education</p>
            <h1 className="font-['Manrope'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#102B46] text-balance">
              Patient Resources &amp; Visit Preparation
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#243447]/85">
              Practical checklists and clear, medically grounded guides to help you prepare for
              your consultation and understand everyday heart health numbers.
            </p>
          </div>
          <EmergencyNotice />
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {patientResourcesData.map((article) => (
            <article
              key={article.id}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4"
            >
              <p className="text-xs font-semibold text-[#159A9C]">{article.category}</p>
              <h2 className="font-['Manrope'] text-xl sm:text-2xl font-bold text-[#102B46]">
                {article.title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#243447]/85">
                {article.summary}
              </p>
              <ul className="pt-2 space-y-2.5 border-t border-slate-100">
                {article.keyPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#243447]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="font-['Manrope'] text-xl font-bold text-[#102B46]">
                Still have questions before visiting?
              </h2>
              <p className="text-sm text-[#243447]/85">
                Review our common patient FAQs or submit an appointment request to our clinic desk.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/#faq"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#102B46] hover:border-[#102B46] transition-colors"
              >
                <span>Read FAQs</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/book-appointment"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-[#102B46] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#159A9C] transition-colors"
              >
                <span>Book Appointment</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
