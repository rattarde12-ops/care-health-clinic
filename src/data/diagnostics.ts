export interface DiagnosticService {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  preparationNote: string;
  availabilityNote: string;
}

export const diagnosticsData: DiagnosticService[] = [
  {
    id: 'ecg',
    name: '12-Lead Electrocardiogram (ECG)',
    shortLabel: 'Resting Electrical Tracing',
    description:
      'A quick, painless test that records the heart’s electrical signals to evaluate heart rate, rhythm regularity, conduction patterns, and signs of prior or current cardiac strain.',
    preparationNote: 'Takes 5–10 minutes. No fasting required; wear comfortable two-piece clothing.',
    availabilityNote: 'Confirm same-day availability when booking your clinic consultation.',
  },
  {
    id: 'echo',
    name: '2D Echocardiography',
    shortLabel: 'Cardiac Ultrasound & Doppler',
    description:
      'A non-invasive ultrasound scan using sound waves to visualize heart chambers, valve movement, wall thickness, and pumping efficiency in real time without radiation.',
    preparationNote: 'Takes 20–30 minutes. No special fasting needed unless advised by the doctor.',
    availabilityNote: 'Scheduled by appointment; confirm slot availability with the clinic desk.',
  },
  {
    id: 'tmt',
    name: 'Treadmill Test (TMT)',
    shortLabel: 'Supervised Exercise ECG',
    description:
      'Evaluates how your heart responds to controlled physical exertion on a medical treadmill while blood pressure and continuous ECG tracings are closely monitored.',
    preparationNote: 'Wear walking shoes and light clothing. Confirm medication instructions before the test.',
    availabilityNote: 'Performed upon cardiologist evaluation or referral; confirm scheduling with clinic.',
  },
  {
    id: 'holter',
    name: 'Holter Monitoring',
    shortLabel: '24–48 Hour Continuous ECG',
    description:
      'A compact, wearable ECG recorder worn during daily routines to detect intermittent palpitations, skipped beats, or rhythm disturbances missed on a brief clinic ECG.',
    preparationNote: 'Avoid showering while wearing the monitor; keep a simple symptom diary during recording.',
    availabilityNote: 'Device booking and hook-up slots must be confirmed in advance with the clinic.',
  },
  {
    id: 'abpm',
    name: 'Ambulatory Blood Pressure Monitoring (ABPM)',
    shortLabel: '24-Hour Blood Pressure Profile',
    description:
      'Automatically measures blood pressure at regular intervals across day and night to distinguish true hypertension from clinic-visit anxiety and assess nighttime blood pressure patterns.',
    preparationNote: 'Wear a loose short-sleeved shirt; continue normal daily activities while keeping arm still during cuff inflation.',
    availabilityNote: 'Confirm cuff reservation and return timing with clinic reception.',
  },
  {
    id: 'screening',
    name: 'Cardiac Risk Screening',
    shortLabel: 'Preventive Assessment & Labs',
    description:
      'Coordinated preventive heart evaluation combining clinical consultation, blood pressure profiling, ECG, and referral for fasting lipid, HbA1c, and kidney panels.',
    preparationNote: 'Overnight 10–12 hour fasting (water permitted) if morning blood tests are coordinated.',
    availabilityNote: 'In-clinic tests and partner diagnostic lab referrals confirmed with clinic staff.',
  },
];
