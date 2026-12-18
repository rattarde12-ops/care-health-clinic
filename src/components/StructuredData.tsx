import { clinicConfig } from '../config/clinicConfig';

export function StructuredData() {
  const { clinic, doctor } = clinicConfig;

  // Only emit LocalBusiness / Physician location & credential schema when clinicConfig is verified.
  const schemaData = clinic.isVerifiedListing
    ? {
        '@context': 'https://schema.org',
        '@type': 'MedicalClinic',
        name: clinic.name,
        description: clinic.tagline,
        medicalSpecialty: 'Cardiology',
        telephone: clinic.phoneHref,
        email: clinic.email,
        url: typeof window !== 'undefined' ? window.location.origin : undefined,
        address: {
          '@type': 'PostalAddress',
          streetAddress: clinic.addressLine1,
          addressLocality: clinic.city,
        },
        physician: {
          '@type': 'Physician',
          name: doctor.fullName,
          medicalSpecialty: 'Cardiology',
          description: doctor.shortIntro,
        },
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'MedicalWebPage',
        name: clinic.name,
        description:
          'Patient education and appointment request portal for clinical and preventive cardiology.',
        specialty: 'Cardiology',
      };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
