import { Link } from 'react-router-dom';
import { clinicConfig } from '../config/clinicConfig';
import { usePageMeta } from '../hooks/usePageMeta';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'disclaimer';
}

const legalContent = {
  privacy: {
    title: 'Privacy Policy',
    description: 'How patient enquiry and appointment request information is handled with respect and confidentiality.',
    sections: [
      {
        heading: 'Information Collected Through Online Forms',
        body: 'When you submit an appointment or contact enquiry on this website, we collect only the details you voluntarily provide—such as your name, phone number, optional email address, age, preferred appointment time, and brief reason for visit—so our clinic coordinator can contact you regarding scheduling.',
      },
      {
        heading: 'Browser Storage & Patient Confidentiality',
        body: 'This website does not store patient health details or personal appointment submissions in browser localStorage or sessionStorage. Submitted requests are validated over the server API.',
      },
      {
        heading: 'Use & Retention of Information',
        body: 'Submitted details are used solely to respond to clinic enquiries and coordinate outpatient appointments. Please avoid submitting sensitive medical records, diagnostic images, or emergency health details through general web forms.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    description: 'Terms governing use of this cardiology clinic website and online appointment request portal.',
    sections: [
      {
        heading: 'Appointment Requests Are Subject to Confirmation',
        body: 'Submitting an online appointment request does not guarantee a confirmed consultation slot. Final appointment timing is confirmed only after verification by our clinic reception desk.',
      },
      {
        heading: 'Diagnostic Testing & Referrals',
        body: 'Availability of diagnostic evaluations (including ECG, 2D Echocardiography, Treadmill Test, Holter, and ABPM) must be confirmed with the clinic staff prior to arrival. Diagnostic tests are performed only when clinically indicated.',
      },
      {
        heading: 'Website Content Accuracy',
        body: 'Clinic timings, consultation scope, and contact details are maintained in clinic configuration and may change on public holidays or during medical emergencies.',
      },
    ],
  },
  disclaimer: {
    title: 'Medical Disclaimer',
    description: 'Important notice regarding educational heart health content and emergency medical care.',
    sections: [
      {
        heading: 'Educational Information Only',
        body: 'All content published on this website—including condition guides, diagnostic explanations, and patient preparation resources—is intended solely for general patient education. It does not constitute individualized medical advice, diagnosis, or treatment.',
      },
      {
        heading: 'No Doctor–Patient Relationship Online',
        body: 'Viewing this website or submitting an appointment or contact form does not establish a doctor–patient relationship. Personalized cardiac evaluation occurs only during an in-person clinical consultation.',
      },
      {
        heading: 'Medical Emergencies',
        body: 'If you or someone nearby experiences sudden or severe chest pain, breathing difficulty, fainting, or stroke-like symptoms, seek immediate emergency hospital care rather than waiting for an online reply or scheduled outpatient appointment.',
      },
    ],
  },
};

export function LegalPage({ type }: LegalPageProps) {
  const doc = legalContent[type];

  usePageMeta({
    title: doc.title,
    description: doc.description,
  });

  return (
    <div className="bg-[#F8FAFC] py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-10 space-y-8">
          <div className="pb-6 border-b border-slate-200 space-y-2">
            <p className="text-sm font-semibold text-[#159A9C]">{clinicConfig.clinic.name}</p>
            <h1 className="font-['Manrope'] text-3xl sm:text-4xl font-bold text-[#102B46]">
              {doc.title}
            </h1>
            <p className="text-sm text-slate-500">{doc.description}</p>
          </div>

          <div className="space-y-6">
            {doc.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="font-['Manrope'] text-lg font-bold text-[#102B46]">
                  {section.heading}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#243447]/90">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200 flex flex-wrap gap-4 text-sm">
            <Link to="/" className="font-semibold text-[#159A9C] hover:text-[#102B46]">
              Return to Home
            </Link>
            <Link to="/contact" className="font-semibold text-[#102B46] hover:text-[#159A9C]">
              Contact Clinic
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
