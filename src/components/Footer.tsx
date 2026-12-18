import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';

export function Footer() {
  const { clinic, doctor } = clinicConfig;
  const socialEntries = Object.entries(clinic.socialLinks).filter(
    ([, url]) => typeof url === 'string' && url.trim().length > 0
  );

  return (
    <footer className="bg-[#102B46] text-slate-200 border-t border-[#102B46]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Doctor Info */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white">
              <svg
                width="26"
                height="26"
                viewBox="0 0 28 28"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M14 24.5C14 24.5 3.5 18.2 3.5 10.6C3.5 6.9 6.4 4.2 9.8 4.2C11.9 4.2 13.3 5.2 14 6.5C14.7 5.2 16.1 4.2 18.2 4.2C21.6 4.2 24.5 6.9 24.5 10.6C24.5 18.2 14 24.5 14 24.5Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.8 12.6H10.2L12 9.2L14.5 15.8L16.5 11.4L18 12.6H21.2"
                  stroke="#159A9C"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-['Manrope'] text-lg font-bold tracking-tight text-white">
                {clinic.name}
              </span>
            </Link>

            <div className="space-y-1 text-sm text-slate-300 leading-relaxed">
              <p className="font-semibold text-white">{doctor.fullName}</p>
              <p>{doctor.qualifications}</p>
              <p>{doctor.specialization}</p>
            </div>

            {socialEntries.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-4 text-sm">
                {socialEntries.map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="capitalize text-slate-300 hover:text-white underline underline-offset-4 transition-colors"
                  >
                    {platform}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Clinic Address & Contact */}
          <div className="lg:col-span-4 space-y-3.5 text-sm">
            <h2 className="font-['Manrope'] text-sm font-semibold text-white tracking-wide">
              Clinic Location &amp; Contact
            </h2>
            <div className="flex items-start gap-2.5 text-slate-300">
              <MapPin className="w-4 h-4 text-[#159A9C] shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p>{clinic.addressLine1}</p>
                <p>{clinic.addressLine2}</p>
                <a
                  href={clinic.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-1.5 text-[#DCEEF5] hover:text-white font-medium underline underline-offset-4"
                >
                  <span>View on Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-slate-300">
              <Phone className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
              <a href={`tel:${clinic.phoneHref}`} className="hover:text-white transition-colors tabular-nums">
                {clinic.phoneDisplay}
              </a>
            </div>

            <div className="flex items-center gap-2.5 text-slate-300">
              <Mail className="w-4 h-4 text-[#159A9C] shrink-0" aria-hidden="true" />
              <a href={`mailto:${clinic.email}`} className="hover:text-white transition-colors break-all">
                {clinic.email}
              </a>
            </div>
          </div>

          {/* Consultation Timings */}
          <div className="lg:col-span-2 space-y-3.5 text-sm">
            <h2 className="font-['Manrope'] text-sm font-semibold text-white tracking-wide">
              Consultation Hours
            </h2>
            <ul className="space-y-2.5 text-slate-300">
              {clinic.timings.map((slot) => (
                <li key={slot.days} className="space-y-0.5">
                  <p className="font-medium text-white flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#159A9C] shrink-0" aria-hidden="true" />
                    <span>{slot.days}</span>
                  </p>
                  <p className="text-xs text-slate-300 pl-5 leading-relaxed">{slot.hours}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick & Legal Links */}
          <div className="lg:col-span-2 space-y-3.5 text-sm">
            <h2 className="font-['Manrope'] text-sm font-semibold text-white tracking-wide">
              Navigation
            </h2>
            <ul className="space-y-2 text-slate-300">
              <li>
                <Link to="/about-doctor" className="hover:text-white transition-colors">
                  About Doctor
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:text-white transition-colors">
                  Treatments
                </Link>
              </li>
              <li>
                <Link to="/diagnostics" className="hover:text-white transition-colors">
                  Diagnostic Services
                </Link>
              </li>
              <li>
                <Link to="/patient-resources" className="hover:text-white transition-colors">
                  Patient Resources
                </Link>
              </li>
              <li>
                <Link to="/book-appointment" className="hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Clinic
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-300">
          <p>
            © {new Date().getFullYear()} {clinic.name}. Informational health content is not a
            substitute for an in-person medical evaluation.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/medical-disclaimer" className="hover:text-white transition-colors">
              Medical Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
