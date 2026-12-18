export type TreatmentIconKey =
  | 'shield-heart'
  | 'heart-pulse'
  | 'gauge'
  | 'activity'
  | 'waves'
  | 'stethoscope'
  | 'droplets'
  | 'clipboard-check'
  | 'refresh-ccw'
  | 'apple';

export interface TreatmentItem {
  id: string;
  slug: string;
  name: string;
  icon: TreatmentIconKey;
  shortDescription: string;
  whatIsIt: string;
  commonSymptoms: string[];
  whyEarlyEvaluationMatters: string;
  howEvaluated: string;
  treatmentApproaches: string[];
  whenToSeekAttention: string;
}

export const treatmentsData: TreatmentItem[] = [
  {
    id: '01',
    slug: 'preventive-cardiology',
    name: 'Preventive Cardiology',
    icon: 'shield-heart',
    shortDescription:
      'Proactive cardiovascular risk evaluation and early intervention for individuals with family history, diabetes, or lifestyle risk factors.',
    whatIsIt:
      'Preventive cardiology focuses on identifying cardiovascular risk factors years before symptoms or heart events occur, helping preserve long-term heart and blood vessel health.',
    commonSymptoms: [
      'Often presents with no noticeable symptoms in early stages',
      'Elevated blood pressure or borderline blood sugar on routine screening',
      'Family history of early heart disease in parents or siblings',
      'Gradual decline in exercise tolerance or unexplained fatigue',
    ],
    whyEarlyEvaluationMatters:
      'Most cardiovascular conditions develop silently over years. Early identification allows targeted lifestyle adjustments and timely medical therapy that significantly reduce future risk.',
    howEvaluated:
      'Evaluation includes a detailed personal and family history, blood pressure assessment, fasting lipid and metabolic lab review, resting ECG, and targeted cardiac imaging when clinically indicated.',
    treatmentApproaches: [
      'Structured nutrition, sleep, and physical activity guidance',
      'Individualized blood pressure and cholesterol targets',
      'Evidence-based preventive medication only when clinically appropriate',
      'Scheduled periodic follow-up to track measurable progress',
    ],
    whenToSeekAttention:
      'Consider a preventive review if you are over 35, have diabetes, high blood pressure, elevated cholesterol, smoke, or have a close relative diagnosed with early heart disease.',
  },
  {
    id: '02',
    slug: 'coronary-artery-disease',
    name: 'Coronary Artery Disease',
    icon: 'heart-pulse',
    shortDescription:
      'Clinical evaluation and ongoing medical management for narrowed heart arteries affecting blood supply to the heart muscle.',
    whatIsIt:
      'Coronary artery disease (CAD) occurs when fatty deposits (plaque) gradually narrow the coronary arteries that supply oxygen-rich blood to the heart muscle.',
    commonSymptoms: [
      'Chest pressure, tightness, or heaviness during exertion or stress',
      'Discomfort radiating to the left arm, neck, jaw, or upper back',
      'Shortness of breath while climbing stairs or walking briskly',
      'Unusual fatigue, particularly in older adults or people with diabetes',
    ],
    whyEarlyEvaluationMatters:
      'Recognizing reduced coronary blood flow early helps prevent progressive heart muscle strain and reduces the risk of an acute heart attack through coordinated medical care.',
    howEvaluated:
      'Assessment begins with clinical symptom profiling, ECG, 2D Echocardiography, and supervised stress testing or referral for specialized imaging when clinically required.',
    treatmentApproaches: [
      'Guideline-directed medical therapy to protect arteries and ease heart workload',
      'Strict control of blood pressure, LDL cholesterol, and blood glucose',
      'Supervised exercise guidance and smoking cessation support',
      'Coordinated hospital referral if interventional procedures are indicated',
    ],
    whenToSeekAttention:
      'Schedule a prompt evaluation for exertional chest discomfort or breathlessness. Seek emergency hospital care immediately for sudden, severe, or resting chest pain.',
  },
  {
    id: '03',
    slug: 'hypertension-management',
    name: 'Hypertension Management',
    icon: 'gauge',
    shortDescription:
      'Accurate diagnosis, ambulatory blood pressure tracking, and tailored control of high blood pressure to protect vital organs.',
    whatIsIt:
      'Hypertension is persistently elevated force of blood against artery walls. Left unmanaged over time, it places extra workload on the heart, kidneys, brain, and eyes.',
    commonSymptoms: [
      'Frequently has no symptoms, earning the name “silent condition”',
      'Occasional morning headaches or a sense of head heaviness',
      'Dizziness, blurred vision, or palpitations during pressure spikes',
      'Shortness of breath if long-standing hypertension affects heart relaxation',
    ],
    whyEarlyEvaluationMatters:
      'Consistent blood pressure control markedly lowers the long-term risk of stroke, heart failure, heart attack, and kidney strain.',
    howEvaluated:
      'Standardized clinic blood pressure checks, home BP log review, 24-hour Ambulatory Blood Pressure Monitoring (ABPM) to rule out white-coat variations, ECG, and kidney/metabolic tests.',
    treatmentApproaches: [
      'Practical sodium reduction, potassium-rich dietary guidance, and weight management',
      'Personalized antihypertensive medication selection with minimal side effects',
      'Screening for secondary causes when blood pressure is difficult to control',
      'Regular monitoring to ensure steady 24-hour blood pressure stability',
    ],
    whenToSeekAttention:
      'Book an evaluation if home or pharmacy readings repeatedly exceed 135/85 mmHg. Seek urgent care if readings exceed 180/120 mmHg with chest pain, vision changes, or weakness.',
  },
  {
    id: '04',
    slug: 'heart-failure-management',
    name: 'Heart Failure Management',
    icon: 'activity',
    shortDescription:
      'Structured outpatient monitoring and medical optimization when the heart muscle needs support pumping or relaxing effectively.',
    whatIsIt:
      'Heart failure means the heart does not pump or fill as efficiently as the body requires. With modern medical therapy and careful follow-up, many patients lead active, comfortable lives.',
    commonSymptoms: [
      'Breathlessness during routine activity or when lying flat at night',
      'Swelling in the ankles, feet, legs, or abdomen from fluid retention',
      'Rapid weight gain over a few days due to water buildup',
      'Persistent tiredness or reduced stamina during everyday tasks',
    ],
    whyEarlyEvaluationMatters:
      'Early optimization of modern guideline therapies strengthens heart function over time, improves breathing comfort, and reduces unplanned hospital admissions.',
    howEvaluated:
      'Detailed physical examination, 2D Echocardiography to measure pumping and relaxation function, ECG, and targeted blood tests (such as natriuretic peptides and kidney electrolytes).',
    treatmentApproaches: [
      'Stepwise titration of evidence-based heart-protective medications',
      'Fluid balance, daily weight tracking, and salt intake guidance',
      'Addressing underlying triggers such as hypertension, valve issues, or rhythm changes',
      'Close outpatient follow-up and coordination with hospital teams when needed',
    ],
    whenToSeekAttention:
      'Consult promptly if you notice progressive ankle swelling or shortness of breath. Seek emergency care for sudden severe breathing difficulty or coughing up frothy pink sputum.',
  },
  {
    id: '05',
    slug: 'arrhythmia-evaluation',
    name: 'Arrhythmia Evaluation',
    icon: 'waves',
    shortDescription:
      'Diagnostic investigation of palpitations, fluttering heartbeats, slow pulses, or irregular heart rhythms.',
    whatIsIt:
      'An arrhythmia is an irregularity in the heart’s electrical timing, causing the heart to beat too fast, too slow, or in an uneven pattern.',
    commonSymptoms: [
      'Awareness of skipped beats, racing pulse, or chest fluttering',
      'Episodes of lightheadedness, dizziness, or near-fainting',
      'Sudden fatigue or unexplained drops in exercise stamina',
      'Brief shortness of breath accompanying rapid heartbeat episodes',
    ],
    whyEarlyEvaluationMatters:
      'While many extra beats are benign, certain rhythm disorders such as atrial fibrillation require timely management to prevent stroke or heart strain.',
    howEvaluated:
      '12-lead ECG, 24- to 48-hour Holter monitoring to capture intermittent episodes, 2D Echocardiography, and thyroid/electrolyte blood screening.',
    treatmentApproaches: [
      'Identifying and reducing triggers such as excess caffeine, poor sleep, or thyroid imbalance',
      'Rate or rhythm-stabilizing medications tailored to the specific arrhythmia',
      'Stroke prevention assessment when indicated for atrial fibrillation',
      'Referral to cardiac electrophysiology specialists for advanced device or ablation care if needed',
    ],
    whenToSeekAttention:
      'Seek consultation for recurrent palpitations or dizzy spells. Obtain emergency medical care immediately if a racing or slow heartbeat occurs with fainting or chest pain.',
  },
  {
    id: '06',
    slug: 'chest-pain-evaluation',
    name: 'Chest Pain Evaluation',
    icon: 'stethoscope',
    shortDescription:
      'Systematic clinical assessment to distinguish cardiac causes of chest discomfort from muscular, digestive, or stress-related causes.',
    whatIsIt:
      'Chest discomfort has many potential origins—ranging from heart arteries and pericardial lining to acid reflux, chest wall strain, or lung conditions. Careful clinical differentiation is essential.',
    commonSymptoms: [
      'Dull ache, pressure, squeezing, or burning across the central or left chest',
      'Discomfort triggered by physical exertion, cold air, or heavy meals',
      'Pain accompanied by sweating, nausea, or shortness of breath',
      'Localized sharp tenderness that changes with posture or deep breathing',
    ],
    whyEarlyEvaluationMatters:
      'Prompt assessment ensures serious cardiac causes are never overlooked while preventing unnecessary anxiety when symptoms turn out to be non-cardiac.',
    howEvaluated:
      'Thorough symptom history, resting 12-lead ECG, physical exam, 2D Echocardiography, and supervised stress testing or referral for urgent hospital diagnostics if high-risk features exist.',
    treatmentApproaches: [
      'Immediate triage to emergency hospital services if acute coronary syndrome is suspected',
      'Targeted cardiac evaluation for stable, exertion-linked chest discomfort',
      'Coordinated management or referral when musculoskeletal or gastric causes are identified',
      'Clear written guidance on warning signs and follow-up timing',
    ],
    whenToSeekAttention:
      'For sudden, crushing, or worsening chest pain—especially with sweating, breathlessness, or faintness—call emergency medical services immediately rather than booking a routine visit.',
  },
  {
    id: '07',
    slug: 'lipid-cholesterol-management',
    name: 'Lipid & Cholesterol Management',
    icon: 'droplets',
    shortDescription:
      'Evidence-based management of elevated LDL cholesterol, triglycerides, and inherited lipid disorders.',
    whatIsIt:
      'Lipids such as cholesterol and triglycerides travel in the bloodstream. Excess LDL (“bad”) cholesterol or very high triglycerides contribute gradually to plaque buildup inside arteries.',
    commonSymptoms: [
      'Typically produces zero physical symptoms until arteries narrow',
      'Occasionally visible as small yellowish deposits around eyelids or tendons in genetic forms',
      'Often discovered incidentally on routine annual blood panels',
    ],
    whyEarlyEvaluationMatters:
      'Managing lipid levels in the context of overall cardiovascular risk—rather than looking at a lab number in isolation—prevents premature artery disease.',
    howEvaluated:
      'Comprehensive lipid profile review, assessment of diabetes/thyroid/liver factors, overall 10-year cardiovascular risk calculation, and screening for familial lipid patterns.',
    treatmentApproaches: [
      'Practical heart-healthy dietary adjustments focusing on fiber, healthy fats, and refined-carb reduction',
      'Personalized cholesterol-lowering therapy matched to your risk profile',
      'Monitoring liver and metabolic safety markers alongside lipid response',
      'Long-term target tracking to keep arterial risk low',
    ],
    whenToSeekAttention:
      'Schedule a consultation if your LDL cholesterol, non-HDL cholesterol, or triglycerides are elevated, or if high cholesterol runs in your family.',
  },
  {
    id: '08',
    slug: 'cardiac-risk-assessment',
    name: 'Cardiac Risk Assessment',
    icon: 'clipboard-check',
    shortDescription:
      'Structured pre-fitness, pre-surgical, and annual cardiovascular screening tailored to age and medical history.',
    whatIsIt:
      'A structured cardiac risk assessment evaluates how well your heart handles everyday and physiological demands, whether before starting intense exercise, undergoing non-cardiac surgery, or for annual health planning.',
    commonSymptoms: [
      'Often sought proactively by asymptomatic individuals wanting clarity',
      'Pre-operative clearance requested by surgical or anesthesia teams',
      'Concerns following borderline ECG or health-check findings',
    ],
    whyEarlyEvaluationMatters:
      'Understanding your baseline cardiac status ensures safe surgical planning, safe fitness progression, and early detection of hidden risk factors.',
    howEvaluated:
      'Physical examination, resting ECG, review of prior labs and medications, and selective 2D Echocardiography or stress testing only when clinically justified.',
    treatmentApproaches: [
      'Clear written cardiovascular risk summary for you or your surgical team',
      'Optimization of blood pressure and heart medications prior to planned procedures',
      'Safe heart-rate and exercise intensity recommendations',
      'Targeted follow-up plan if any subtle abnormality is noted',
    ],
    whenToSeekAttention:
      'Book ahead of planned surgeries, before starting high-intensity endurance training over age 40, or if a routine health check flagged an abnormal ECG.',
  },
  {
    id: '09',
    slug: 'post-heart-attack-followup',
    name: 'Post-Heart Attack Follow-up',
    icon: 'refresh-ccw',
    shortDescription:
      'Dedicated recovery care, medication reconciliation, and secondary prevention after a cardiac event, stent, or bypass surgery.',
    whatIsIt:
      'Recovery after a heart attack, angioplasty (stent), or bypass surgery continues long after hospital discharge. Ongoing outpatient care protects the heart muscle and prevents repeat events.',
    commonSymptoms: [
      'Questions or mild fatigue during early weeks of recovery',
      'Medication side effects such as bruising, dizziness, or muscle ache',
      'Emotional stress, anxiety about exertion, or uncertainty around safe activity',
      'Occasional chest twinges needing careful clinical reassurance vs. evaluation',
    ],
    whyEarlyEvaluationMatters:
      'Structured follow-up ensures vital antiplatelet, cholesterol, and heart-protective medications are taken safely and adjusted accurately as your heart recovers.',
    howEvaluated:
      'Review of hospital discharge summary and angiogram/procedure notes, blood pressure and pulse check, ECG, repeat 2D Echo when due, and lab monitoring.',
    treatmentApproaches: [
      'Clear medication schedule explanation and adherence support',
      'Gradual, safe return-to-walking and cardiac rehabilitation guidance',
      'Strict secondary prevention targets for LDL cholesterol, BP, and glucose',
      'Coordination with interventional or surgical teams if symptoms recur',
    ],
    whenToSeekAttention:
      'Arrange follow-up within 1–2 weeks of hospital discharge, or sooner if you experience new chest discomfort, swelling, or medication side effects.',
  },
  {
    id: '10',
    slug: 'lifestyle-counselling',
    name: 'Lifestyle & Heart Health Counselling',
    icon: 'apple',
    shortDescription:
      'Realistic, culturally practical guidance on nutrition, physical activity, sleep, tobacco cessation, and stress recovery.',
    whatIsIt:
      'Daily habits shape blood pressure, cholesterol, blood sugar, and vascular inflammation. Sustainable lifestyle care translates medical guidelines into practical daily routines.',
    commonSymptoms: [
      'Borderline blood pressure, rising waist circumference, or pre-diabetes',
      'Difficulty maintaining consistent exercise or balanced home meals',
      'High work stress, disrupted sleep, or daytime fatigue',
      'Desire to quit smoking or tobacco with medical support',
    ],
    whyEarlyEvaluationMatters:
      'Even modest, steady improvements in sleep, movement, and nutrition measurably lower blood pressure and metabolic strain—often complementing or reducing medication burden.',
    howEvaluated:
      'Review of daily meal patterns, work schedule, sleep quality, stress load, tobacco exposure, and baseline fitness alongside routine cardiac vitals.',
    treatmentApproaches: [
      'Practical meal-planning principles suited to Indian and contemporary home cooking',
      'Safe, progressive aerobic and strength activity recommendations',
      'Evidence-based strategies for sleep hygiene and stress regulation',
      'Medical and behavioral support for tobacco cessation',
    ],
    whenToSeekAttention:
      'Schedule a consultation whenever you want structured, medically grounded guidance to lower cardiovascular risk or build safer daily heart habits.',
  },
];
