import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about-doctor', label: 'About Doctor', end: false },
  { to: '/treatments', label: 'Treatments', end: false },
  { to: '/diagnostics', label: 'Diagnostic Services', end: false },
  { to: '/patient-resources', label: 'Patient Resources', end: false },
  { to: '/contact', label: 'Contact', end: false },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Clinic Logo & Minimalist Heart/Pulse Mark */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-[#102B46] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159A9C] rounded-md"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M14 24.5C14 24.5 3.5 18.2 3.5 10.6C3.5 6.9 6.4 4.2 9.8 4.2C11.9 4.2 13.3 5.2 14 6.5C14.7 5.2 16.1 4.2 18.2 4.2C21.6 4.2 24.5 6.9 24.5 10.6C24.5 18.2 14 24.5 14 24.5Z"
              stroke="#102B46"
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
          <span className="font-['Manrope'] text-base sm:text-lg font-bold tracking-tight text-[#102B46]">
            {clinicConfig.clinic.name}
          </span>
        </Link>

        {/* Zone 2: Desktop Single-Line Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `text-sm font-medium whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159A9C] ${
                  isActive
                    ? 'text-[#102B46] border-[#159A9C]'
                    : 'text-[#243447]/80 border-transparent hover:text-[#102B46] hover:border-slate-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/book-appointment"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#102B46] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#159A9C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159A9C]"
          >
            Book Appointment
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#102B46] hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159A9C]"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-5 shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#DCEEF5]/60 text-[#102B46] font-semibold'
                      : 'text-[#243447] hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-2.5">
            <Link
              to="/book-appointment"
              className="min-h-[44px] inline-flex items-center justify-center rounded-lg bg-[#102B46] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#159A9C] transition-colors"
            >
              Book Appointment
            </Link>
            <a
              href={`tel:${clinicConfig.clinic.phoneHref}`}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-[#102B46] hover:bg-slate-50 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#159A9C]" aria-hidden="true" />
              <span>Call {clinicConfig.clinic.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
