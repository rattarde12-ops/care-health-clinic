import { Link } from 'react-router-dom';
import { CalendarCheck, Info, PhoneCall } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { diagnosticsData } from '../data/diagnostics';
import { usePageMeta } from '../hooks/usePageMeta';
import { ResilientImage } from '../components/ResilientImage';
import { EmergencyNotice } from '../components/EmergencyNotice';

export function DiagnosticsPage() {
  usePageMeta({
    title: 'Cardiac Diagnostic Services — ECG, 2D Echo, TMT, Holter & ABPM',
    description:
      'Learn about non-invasive cardiac diagnostic evaluations including ECG, 2D Echocardiography, Treadmill Test, Holter, and Ambulatory BP Monitoring.',
  });

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-white border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm font-semibold text-[#159A9C]">Cardiac Diagnostics</p>
            <h1 className="font-['Manrope'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#102B46] text-balance">
              Non-Invasive Heart Testing &amp; Screening
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#243447]/85 max-w-2xl">
              Targeted cardiac testing provides clear answers about heart rhythm, pumping strength,
              blood pressure patterns, and exertion response. Tests are scheduled following clinical
              evaluation or physician referral.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/book-appointment"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-[#102B46] px-6 py-3 text-sm font-semibold text-white hover:bg-[#159A9C] transition-colors"
              >
                <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                <span>Request Diagnostic Appointment</span>
              </Link>
              <a
                href={`tel:${clinicConfig.clinic.phoneHref}`}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#102B46] hover:border-[#102B46] transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#159A9C]" aria-hidden="true" />
                <span>Call to Confirm Availability</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-[#F8FAFC] shadow-sm">
              <ResilientImage
                src={clinicConfig.images.diagnosticSuite}
                alt="Cardiology diagnostic examination room with ECG and echocardiography equipment"
                fallbackLabel="Cardiology Diagnostic Suite"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-xl border border-slate-200 bg-[#DCEEF5]/45 p-5 flex items-start gap-3 text-sm text-[#243447]">
            <Info className="w-5 h-5 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Availability &amp; Referral Policy:</strong> Diagnostic test timings, in-clinic
              equipment availability, and partner diagnostic center referrals must be confirmed with
              the clinic desk when scheduling your appointment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {diagnosticsData.map((diag) => (
              <article
                key={diag.id}
                className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <p className="text-xs font-semibold text-[#159A9C]">{diag.shortLabel}</p>
                  <h2 className="font-['Manrope'] text-xl font-bold text-[#102B46]">{diag.name}</h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[#243447]/90">
                    {diag.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-[#243447]/80">
                  <p>
                    <strong className="text-[#102B46]">Preparation:</strong> {diag.preparationNote}
                  </p>
                  <p>
                    <strong className="text-[#102B46]">Scheduling:</strong> {diag.availabilityNote}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <EmergencyNotice />
        </div>
      </section>
    </div>
  );
}
