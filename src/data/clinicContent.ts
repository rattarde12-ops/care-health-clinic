export interface FeatureBlock {
  number: string;
  title: string;
  description: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  description: string;
}

export interface SampleTestimonial {
  id: string;
  label: string;
  patientName: string;
  visitContext: string;
  quote: string;
  isDemonstration: true;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PatientResourceArticle {
  id: string;
  category: string;
  title: string;
  summary: string;
  keyPoints: string[];
}

export interface DoctorProfileContent {
  introductionParagraphs: string[];
  education: { degree: string; institution: string; note: string }[];
  training: string[];
  experience: string[];
  specialInterests: string[];
  areasOfExpertise: string[];
  membershipsAndRegistration: string[];
  clinicalPhilosophy: string;
}

export const whyChooseItems: FeatureBlock[] = [
  {
    number: '01',
    title: 'Individualized Patient Care',
    description:
      'Consultations are paced around your medical history, lifestyle realities, and specific concerns rather than rushed templates.',
  },
  {
    number: '02',
    title: 'Evidence-Based Medical Approach',
    description:
      'Diagnostic testing and treatment plans align with established international and Indian cardiology clinical guidelines.',
  },
  {
    number: '03',
    title: 'Preventive Heart Health',
    description:
      'Strong focus on catching blood pressure, lipid, and metabolic risk early—before avoidable cardiac complications develop.',
  },
  {
    number: '04',
    title: 'Clear Communication',
    description:
      'Test results, ECG findings, and medication purposes are explained in plain language so you and your family feel informed.',
  },
  {
    number: '05',
    title: 'Comprehensive Cardiac Evaluation',
    description:
      'Coordinated access to consultation, resting ECG, echocardiography, and ambulatory monitoring guidance under one practice.',
  },
  {
    number: '06',
    title: 'Convenient Appointment Scheduling',
    description:
      'Simple online appointment request submission and direct WhatsApp enquiry coordination to minimize clinic waiting times.',
  },
];

export const patientJourneySteps: JourneyStep[] = [
  {
    step: '01',
    title: 'Book Your Appointment',
    description:
      'Submit your preferred date, time slot, and visit reason online or via WhatsApp. Our desk confirms slot availability.',
  },
  {
    step: '02',
    title: 'Initial Consultation',
    description:
      'Review your symptoms, past medical records, current medications, and family heart history in a calm, unhurried visit.',
  },
  {
    step: '03',
    title: 'Cardiac Evaluation',
    description:
      'Targeted physical examination and, only when clinically indicated, non-invasive tests such as ECG, Echo, or lab screening.',
  },
  {
    step: '04',
    title: 'Personalized Care Plan',
    description:
      'Leave with a clear written summary covering lifestyle habits, medication clarity, warning signs, and follow-up timing.',
  },
];

/**
 * SAMPLE DEMONSTRATION TESTIMONIALS
 * Marked explicitly as demonstration content. Replace only with verified,
 * consented patient testimonials approved by the clinic.
 */
export const sampleTestimonials: SampleTestimonial[] = [
  {
    id: 'demo-1',
    label: 'Sample Demonstration Entry',
    patientName: 'Sample Patient A.',
    visitContext: 'Preventive Heart Check-up (Demo Placeholder)',
    quote:
      'Sample demonstration text illustrating how verified patient feedback regarding consultation clarity, appointment scheduling, and attentive care will appear once approved by the clinic.',
    isDemonstration: true,
  },
  {
    id: 'demo-2',
    label: 'Sample Demonstration Entry',
    patientName: 'Sample Patient B.',
    visitContext: 'Hypertension Follow-up (Demo Placeholder)',
    quote:
      'Sample demonstration text showing how consented patient experiences regarding blood pressure monitoring and clear medication explanations can be featured here.',
    isDemonstration: true,
  },
  {
    id: 'demo-3',
    label: 'Sample Demonstration Entry',
    patientName: 'Sample Patient C.',
    visitContext: 'Post-Discharge Cardiac Review (Demo Placeholder)',
    quote:
      'Sample demonstration text representing future verified reviews about structured recovery guidance and supportive family communication.',
    isDemonstration: true,
  },
];

export const faqItems: FaqItem[] = [
  {
    id: 'when-consult',
    question: 'When should I consult a cardiologist?',
    answer:
      'Consider consulting a cardiologist if you experience recurring chest discomfort, unexplained breathlessness, palpitations, dizziness, or swelling in your feet, or if you have high blood pressure, diabetes, elevated cholesterol, or a family history of early heart disease. For sudden severe chest pain or fainting, seek emergency hospital care immediately rather than scheduling an outpatient visit.',
  },
  {
    id: 'warning-signs',
    question: 'What are common warning signs of heart disease?',
    answer:
      'Common warning signs include pressure, tightness, or heaviness in the chest (especially during exertion), pain spreading to the arm, neck, jaw, or back, shortness of breath during light activity or when lying flat, cold sweats, unexplained dizziness, fainting, or persistent ankle swelling. Symptoms can also feel subtle—such as unusual fatigue—especially in women, older adults, and people with diabetes.',
  },
  {
    id: 'appointment-needed',
    question: 'Do I need an appointment before visiting?',
    answer:
      'Yes, scheduling an appointment in advance helps keep waiting times short and ensures adequate consultation time—particularly if you also require diagnostic tests such as an ECG or 2D Echocardiogram. Submitting an online request or contacting the clinic desk allows our coordinator to confirm an available slot.',
  },
  {
    id: 'what-to-bring',
    question: 'What should I bring to my first consultation?',
    answer:
      'Please bring any recent blood test reports (lipid profile, blood sugar/HbA1c, kidney function), previous ECGs, echocardiogram reports, hospital discharge summaries, and a complete list—or the actual strips/bottles—of all current medications and supplements you take, along with any home blood pressure readings you have recorded.',
  },
  {
    id: 'during-checkup',
    question: 'What happens during a cardiac check-up?',
    answer:
      'Your visit begins with a detailed conversation about your symptoms, lifestyle, and medical history, followed by blood pressure measurement and a heart and lung physical examination. Depending on your needs, a resting ECG or other non-invasive evaluations may be advised, and your doctor will walk you through the findings and next steps.',
  },
  {
    id: 'maintain-healthy-heart',
    question: 'How can I maintain a healthy heart?',
    answer:
      'Foundational habits include staying physically active most days of the week (such as brisk walking), eating balanced meals rich in vegetables, whole grains, and fiber while moderating excess salt and refined sugars, avoiding all tobacco, prioritizing 7–8 hours of quality sleep, managing stress, and keeping blood pressure, blood sugar, and cholesterol checked periodically.',
  },
  {
    id: 'diagnostic-tests-available',
    question: 'Are diagnostic tests available at the clinic?',
    answer:
      'Non-invasive cardiac evaluations such as ECG, 2D Echocardiography, Treadmill Testing (TMT), Holter monitoring, and 24-hour Ambulatory Blood Pressure Monitoring are coordinated through the clinic or partner diagnostic facilities. Please confirm exact same-day availability and preparation instructions with the clinic desk when booking.',
  },
];

export const patientResourcesData: PatientResourceArticle[] = [
  {
    id: 'first-visit-checklist',
    category: 'Appointment Preparation',
    title: 'First Consultation Checklist: What to Bring',
    summary:
      'Organizing a few key documents before your visit helps your cardiologist review your history accurately without repeating unnecessary tests.',
    keyPoints: [
      'Current prescription list with exact dosages (including over-the-counter pain relievers or herbal supplements)',
      'Recent lab results from the past 6–12 months (lipid panel, fasting glucose/HbA1c, creatinine, thyroid)',
      'Prior ECG tracings, 2D Echo reports, angiogram CDs, or discharge summaries',
      'A 7-day log of home blood pressure and pulse readings if you monitor at home',
    ],
  },
  {
    id: 'understanding-numbers',
    category: 'Preventive Education',
    title: 'Understanding Blood Pressure & Cholesterol Basics',
    summary:
      'Medical numbers carry meaning only in the context of your overall health profile. Here is what routine cardiovascular markers measure.',
    keyPoints: [
      'Blood pressure records systolic (pumping pressure) over diastolic (resting pressure) in mmHg',
      'LDL cholesterol and non-HDL cholesterol reflect particles most linked to arterial plaque buildup',
      'HbA1c measures your average blood sugar control over roughly three months',
      'Target ranges are individualized by your physician based on age, diabetes, and prior heart history',
    ],
  },
  {
    id: 'emergency-vs-routine',
    category: 'Safety Guidance',
    title: 'When to Seek Emergency Care vs. Clinic Consultation',
    summary:
      'Knowing when symptoms need immediate hospital emergency attention rather than an outpatient clinic appointment can save critical time.',
    keyPoints: [
      'Emergency signs: Sudden crushing chest pressure, pain spreading to jaw/arm/back, severe breathlessness, cold sweats, or fainting',
      'Do not drive yourself or wait for an online booking confirmation if emergency symptoms occur',
      'Outpatient clinic visits are suited for stable follow-ups, preventive screening, chronic BP/lipid review, and non-urgent symptoms',
    ],
  },
  {
    id: 'heart-healthy-habits',
    category: 'Daily Lifestyle',
    title: 'Practical Heart-Healthy Habits for Everyday Life',
    summary:
      'Consistent, realistic daily choices support blood vessels, heart rhythm stability, and long-term energy.',
    keyPoints: [
      'Aim for at least 150 minutes of moderate aerobic activity per week, cleared with your doctor if you have cardiac symptoms',
      'Limit hidden dietary salt in packaged snacks, pickles, and processed foods',
      'Prioritize consistent sleep schedules and seek evaluation for loud snoring or daytime sleepiness',
      'Avoid smoking and second-hand smoke completely; ask for structured cessation support if needed',
    ],
  },
];

export const doctorProfilePlaceholderContent: DoctorProfileContent = {
  introductionParagraphs: [
    'This profile demonstrates the structure for your clinic’s lead cardiologist biography. Replace the placeholder credentials, institution names, and registration details in the clinic configuration with verified information prior to launch.',
    'The clinical approach centers on unhurried listening, careful physical examination, judicious use of diagnostic tests, and empowering patients and families with clear, practical explanations at every step.',
  ],
  education: [
    {
      degree: '[DM — Cardiology]',
      institution: '[Medical Institution / University Name — Editable Placeholder]',
      note: '[Year — Optional Verified Detail]',
    },
    {
      degree: '[MD — General Medicine]',
      institution: '[Medical Institution / University Name — Editable Placeholder]',
      note: '[Year — Optional Verified Detail]',
    },
    {
      degree: '[MBBS]',
      institution: '[Medical College Name — Editable Placeholder]',
      note: '[Year — Optional Verified Detail]',
    },
  ],
  training: [
    '[Postgraduate Residency & Fellowship Training in Clinical Cardiology — Editable Placeholder]',
    '[Non-Invasive Cardiac Imaging Training: 2D Echocardiography & Stress Testing — Editable Placeholder]',
    '[Preventive Cardiology & Risk Factor Management Training — Editable Placeholder]',
  ],
  experience: [
    '[Current Role: Consultant Cardiologist, Care Heart Clinic — Editable Placeholder]',
    '[Prior Clinical Appointments: Hospital / Department Experience — Editable Placeholder]',
    '[Outpatient Cardiac Diagnostics & Longitudinal Follow-up Experience — Editable Placeholder]',
  ],
  specialInterests: [
    'Preventive Cardiology & Early Risk Screening',
    'Hypertension & Resistant Blood Pressure Evaluation',
    'Coronary Artery Disease & Post-Event Recovery',
    'Non-Invasive Cardiac Diagnostics (ECG, 2D Echo, Holter, ABPM)',
  ],
  areasOfExpertise: [
    'Preventive Heart Care & Risk Stratification',
    'Hypertension & Lipid Disorders',
    'Heart Failure Outpatient Optimization',
    'Arrhythmia & Palpitation Workup',
    'Chest Pain Clinical Evaluation',
    'Pre-Operative Cardiac Risk Assessment',
  ],
  membershipsAndRegistration: [
    '[State / National Medical Council Registration No.: Add Verified Registration Number]',
    '[Professional Medical Society Memberships: Add Verified Memberships Only]',
  ],
  clinicalPhilosophy:
    'Good heart care begins with attentive listening. Every test ordered should answer a clear clinical question, and every patient deserves to understand their diagnosis, options, and daily care plan without medical jargon.',
};
