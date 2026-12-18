import { Link } from 'react-router-dom';
import { ArrowLeft, CalendarCheck } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found. Navigate back to our cardiology clinic home page or book an appointment.',
  });

  return (
    <div className="bg-[#F8FAFC] py-20 lg:py-28">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <p className="text-sm font-semibold text-[#159A9C] tabular-nums">404 Error</p>
        <h1 className="font-['Manrope'] text-3xl sm:text-4xl font-bold text-[#102B46]">
          Page Not Found
        </h1>
        <p className="text-base text-[#243447]/85 leading-relaxed">
          The page you are looking for may have been moved or is unavailable. Use the links below
          to return to our clinic overview or request an appointment.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#102B46] hover:border-[#102B46] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            to="/book-appointment"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-[#102B46] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#159A9C] transition-colors"
          >
            <CalendarCheck className="w-4 h-4" aria-hidden="true" />
            <span>Book Appointment</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
