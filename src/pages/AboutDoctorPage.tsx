import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck, CheckCircle2, Info } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';
import { doctorProfilePlaceholderContent } from '../data/clinicContent';
import { usePageMeta } from '../hooks/usePageMeta';
import { ResilientImage } from '../components/ResilientImage';

export function AboutDoctorPage() {
  usePageMeta({
    title: `About ${clinicConfig.doctor.fullName} — Cardiologist Profile`,
    description: `Learn about the clinical philosophy, qualifications, training, and areas of cardiology focus of ${clinicConfig.doctor.fullName}.`,
  });

  const { doctor } = clinicConfig;
  const profile = doctorProfilePlaceholderContent;

  return (
    <div className="bg-[#F8FAFC]">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200/80 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-4">
              <div className="aspect-[3/4] max-w-sm mx-auto lg:max-w-none rounded-xl overflow-hidden border border-slate-200 bg-[#F8FAFC] shadow-sm">
                <ResilientImage
                  src={clinicConfig.images.doctorPortrait}
                  alt={`Portrait of ${doctor.fullName}, Cardiologist`}
                  fallbackLabel={doctor.fullName}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <p className="text-sm font-semibold text-[#159A9C]">Doctor Profile</p>
              <h1 className="font-['Manrope'] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#102B46] text-balance">
                {doctor.fullName}
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#243447]">
                {doctor.qualifications} · {doctor.specialization}
              </p>

              <div className="space-y-3 text-base leading-relaxed text-[#243447]/90 max-w-2xl">
                {profile.introductionParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/book-appointment"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-[#102B46] px-6 py-3 text-sm font-semibold text-white hover:bg-[#159A9C] transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Schedule a Consultation</span>
                </Link>
                <Link
                  to="/treatments"
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#102B46] hover:border-[#102B46] transition-colors"
                >
                  <span>Explore Areas of Care</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {doctor.isPlaceholderProfile && (
            <div className="mt-8 rounded-xl border border-slate-200 bg-[#DCEEF5]/40 px-5 py-3.5 text-sm text-[#243447] flex items-start gap-3">
              <Info className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong>Editable Profile Placeholders:</strong> Personal qualifications, medical
                council registration numbers, and institutional appointments shown below are
                structured placeholders ready to be updated in the clinic configuration file.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Main Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Clinical Philosophy */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-3">
              <h2 className="font-['Manrope'] text-2xl font-bold text-[#102B46]">
                Clinical Philosophy
              </h2>
              <p className="text-base leading-relaxed text-[#243447]">
                “{profile.clinicalPhilosophy}”
              </p>
            </div>

            {/* Educational Qualifications */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
              <h2 className="font-['Manrope'] text-2xl font-bold text-[#102B46]">
                Educational Qualifications
              </h2>
              <div className="divide-y divide-slate-200">
                {profile.education.map((edu, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0 space-y-1">
                    <p className="font-['Manrope'] text-base font-bold text-[#102B46]">
                      {edu.degree}
                    </p>
                    <p className="text-sm text-[#243447]">{edu.institution}</p>
                    <p className="text-xs text-slate-500">{edu.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Medical Training */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
              <h2 className="font-['Manrope'] text-2xl font-bold text-[#102B46]">
                Medical Training
              </h2>
              <ul className="space-y-3">
                {profile.training.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#243447]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#159A9C] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Professional Experience */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
              <h2 className="font-['Manrope'] text-2xl font-bold text-[#102B46]">
                Professional Experience
              </h2>
              <p className="text-sm font-medium text-[#159A9C]">{doctor.yearsOfExperience}</p>
              <ul className="space-y-3">
                {profile.experience.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#243447]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#159A9C] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sidebar Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-['Manrope'] text-lg font-bold text-[#102B46]">
                Special Interests
              </h2>
              <ul className="space-y-2.5 text-sm text-[#243447]">
                {profile.specialInterests.map((interest) => (
                  <li key={interest} className="pb-2.5 border-b border-slate-100 last:border-0 last:pb-0">
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-['Manrope'] text-lg font-bold text-[#102B46]">
                Areas of Expertise
              </h2>
              <ul className="space-y-2.5 text-sm text-[#243447]">
                {profile.areasOfExpertise.map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-[#159A9C] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <h2 className="font-['Manrope'] text-lg font-bold text-[#102B46]">
                Medical Memberships &amp; Registrations
              </h2>
              <ul className="space-y-2.5 text-sm text-[#243447]">
                {profile.membershipsAndRegistration.map((entry, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {entry}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#102B46] text-white p-6 space-y-4">
              <h3 className="font-['Manrope'] text-lg font-bold text-white">
                Book an Outpatient Visit
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Request an appointment online or contact our clinic desk to confirm consultation
                hours.
              </p>
              <Link
                to="/book-appointment"
                className="min-h-[44px] w-full inline-flex items-center justify-center rounded-lg bg-[#159A9C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#128385] transition-colors"
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
