export interface ConsultationTiming {
  days: string;
  hours: string;
}

export interface SocialLinks {
  linkedin?: string;
  instagram?: string;
  youtube?: string;
}

export interface ClinicConfig {
  clinic: {
    name: string;
    tagline: string;
    city: string;
    addressLine1: string;
    addressLine2: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string; // Digits only with country code, e.g. "919800000000"
    email: string;
    googleMapsUrl: string;
    timings: ConsultationTiming[];
    socialLinks: SocialLinks;
    isVerifiedListing: boolean;
  };
  doctor: {
    fullName: string;
    qualifications: string;
    specialization: string;
    yearsOfExperience: string;
    registrationDetails: string;
    shortIntro: string;
    isPlaceholderProfile: boolean;
  };
  images: {
    heroConsultation: string;
    doctorPortrait: string;
    diagnosticSuite: string;
    preventiveConsultation: string;
  };
  booking: {
    timeSlots: string[];
    consultationTypes: string[];
  };
}

/**
 * CENTRALIZED CLINIC CONFIGURATION
 * Update the values below with your verified clinic details, medical registration,
 * consultation timings, and contact channels before publishing.
 */
export const clinicConfig: ClinicConfig = {
  clinic: {
    name: 'Care Heart Clinic',
    tagline: 'Clinical & Preventive Cardiology Practice',
    city: '[City]',
    addressLine1: '[Clinic Suite / Building Name, Street Address]',
    addressLine2: '[Locality, City — PIN Code]',
    phoneDisplay: '+91 98000 00000',
    phoneHref: '+919800000000',
    whatsappNumber: '919800000000',
    email: 'appointments@cardiacare-clinic.example',
    googleMapsUrl: 'https://maps.google.com/?q=Cardiology+Clinic',
    timings: [
      {
        days: 'Monday – Friday',
        hours: '9:30 AM – 1:30 PM · 4:30 PM – 7:30 PM',
      },
      {
        days: 'Saturday',
        hours: '9:30 AM – 2:00 PM',
      },
      {
        days: 'Sunday',
        hours: 'Closed (For emergencies, visit your nearest hospital ER)',
      },
    ],
    // Leave social URLs empty unless verified clinic accounts exist
    socialLinks: {},
    isVerifiedListing: false,
  },
  doctor: {
    fullName: 'Dr. Ananya Sharma',
    qualifications: '[MBBS, MD (General Medicine), DM (Cardiology)]',
    specialization: 'Consultant Cardiologist · Preventive & Clinical Cardiology',
    yearsOfExperience: '[12+ Years Experience — Editable Placeholder]',
    registrationDetails: '[Medical Council Registration No.: Update with verified ID]',
    shortIntro:
      'Dedicated to unhurried cardiac consultations, clear diagnostic explanations, and evidence-based prevention plans tailored to each patient’s medical history and daily life.',
    isPlaceholderProfile: true,
  },
  images: {
    heroConsultation: '/src/assets/images/hero_cardiologist_consultation_1797515993225.jpg',
    doctorPortrait: '/src/assets/images/doctor_specialist_portrait_1797515992686.jpg',
    diagnosticSuite: '/src/assets/images/clinic_diagnostic_suite_1797515993088.jpg',
    preventiveConsultation: '/src/assets/images/preventive_heart_consultation_1797515993293.jpg',
  },
  booking: {
    timeSlots: [
      '09:30 AM – 10:30 AM',
      '10:30 AM – 11:30 AM',
      '11:30 AM – 12:30 PM',
      '12:30 PM – 01:30 PM',
      '04:30 PM – 05:30 PM',
      '05:30 PM – 06:30 PM',
      '06:30 PM – 07:30 PM',
    ],
    consultationTypes: [
      'General Cardiology Consultation',
      'Follow-up Consultation',
      'Preventive Heart Check-up',
    ],
  },
};

export function buildWhatsAppUrl(message: string): string {
  const digits = clinicConfig.clinic.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
