// MedAssist Prediction Engine
// Reads from the Excel database and performs symptom matching

import * as XLSX from 'xlsx';

let cachedData = null;

export async function loadDiseaseDatabase() {
  if (cachedData) return cachedData;
  
  const response = await fetch('/Real_Disease_Symptom_Database_220.xlsx');
  const arrayBuffer = await response.arrayBuffer();
  const workbook = XLSX.read(arrayBuffer, { type: 'arraybuffer' });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const data = XLSX.utils.sheet_to_json(sheet);
  
  // Parse symptoms arrays
  cachedData = data.map(row => ({
    ...row,
    SymptomsArray: row.Symptoms 
      ? row.Symptoms.split(',').map(s => s.trim().toLowerCase()) 
      : []
  }));
  
  return cachedData;
}

function getAgeGroup(age) {
  if (age < 13) return 'Child';
  if (age >= 60) return 'Senior';
  return 'Adult';
}

function severityScore(severity) {
  switch (severity?.toLowerCase()) {
    case 'mild': return 1;
    case 'moderate': return 2;
    case 'severe': return 3;
    default: return 2;
  }
}

export function predictDiseases({ symptoms, age, severity, days, database }) {
  const selectedLower = symptoms.map(s => s.toLowerCase());
  const userAgeGroup = getAgeGroup(parseInt(age));
  const userSeverityScore = severityScore(severity);

  const results = database.map(disease => {
    const diseaseSymptoms = disease.SymptomsArray;
    
    // Symptom match count
    const matchedSymptoms = selectedLower.filter(s => diseaseSymptoms.includes(s));
    const matchCount = matchedSymptoms.length;
    
    if (matchCount === 0) return null;
    
    // Jaccard similarity
    const union = new Set([...selectedLower, ...diseaseSymptoms]).size;
    const jaccardScore = matchCount / union;
    
    // Precision: how many selected symptoms match
    const precisionScore = matchCount / Math.max(selectedLower.length, 1);
    
    // Combined symptom score
    const symptomScore = (jaccardScore * 0.4 + precisionScore * 0.6);
    
    // Age group bonus
    let ageBonus = 0;
    if (disease.Age_Group === 'All') ageBonus = 0.05;
    else if (disease.Age_Group === userAgeGroup) ageBonus = 0.1;
    else ageBonus = -0.05;
    
    // Severity match
    const diseaseSeverityScore = severityScore(disease.Severity);
    const severityDiff = Math.abs(diseaseSeverityScore - userSeverityScore);
    const severityBonus = severityDiff === 0 ? 0.1 : severityDiff === 1 ? 0 : -0.1;
    
    // Days match
    const minDays = parseInt(disease.Min_Days) || 1;
    const maxDays = parseInt(disease.Max_Days) || 30;
    const userDays = parseInt(days) || 1;
    let daysBonus = 0;
    if (userDays >= minDays && userDays <= maxDays) daysBonus = 0.08;
    else if (userDays < minDays) daysBonus = -0.03;
    else daysBonus = -0.05;
    
    // Final confidence
    let confidence = symptomScore + ageBonus + severityBonus + daysBonus;
    confidence = Math.min(Math.max(confidence, 0.02), 0.97);
    
    return {
      ...disease,
      confidence: Math.round(confidence * 100),
      matchedSymptoms: matchedSymptoms.map(s => s.charAt(0).toUpperCase() + s.slice(1)),
      matchCount
    };
  })
  .filter(Boolean)
  .sort((a, b) => b.confidence - a.confidence)
  .slice(0, 5);

  return results;
}

export const ALL_SYMPTOMS = [
  'Abdominal Pain', 'Acidity', 'Anxiety', 'Back Pain', 'Bloating',
  'Blurred Vision', 'Body Ache', 'Burning Urination', 'Chest Pain', 'Chills',
  'Cold Sensitivity', 'Confusion', 'Constipation', 'Cough', 'Cramps',
  'Depression', 'Diarrhea', 'Dizziness', 'Dry Mouth', 'Dry Skin',
  'Ear Pain', 'Eye Redness', 'Fatigue', 'Fever', 'Frequent Urination',
  'Gas', 'Hair Loss', 'Headache', 'Heartburn', 'Heat Sensitivity',
  'Hoarseness', 'Insomnia', 'Irritability', 'Itching', 'Joint Pain',
  'Loss of Appetite', 'Low Energy', 'Memory Loss', 'Mood Swings', 'Muscle Pain',
  'Nasal Congestion', 'Nausea', 'Neck Pain', 'Numbness', 'Palpitations',
  'Runny Nose', 'Shortness of Breath', 'Skin Rash', 'Sneezing', 'Sore Throat',
  'Sweating', 'Swelling', 'Thirst', 'Tingling', 'Tremors',
  'Vomiting', 'Weakness', 'Weight Loss'
];

export const HEALTH_TIPS = [
  "Staying hydrated helps your body heal faster.",
  "Rest is essential for recovery. Listen to your body.",
  "Early attention to symptoms leads to better outcomes.",
  "Your wellness matters — small steps make a big difference.",
  "A healthy diet supports your immune system naturally.",
  "Regular gentle movement can speed up recovery.",
  "Quality sleep is one of nature's best medicines.",
  "Breathing exercises can help manage stress and pain."
];

export function getPositiveNote(confidence) {
  if (confidence >= 70) return "Early identification helps improve recovery outcomes.";
  if (confidence >= 50) return "Awareness is the first step to feeling better.";
  return "Understanding your health empowers better decisions.";
}

export function getOTCMedicines(disease) {
  if (!disease?.OTC_Medicines) return [];
  return disease.OTC_Medicines.split(',').map(m => m.trim()).filter(Boolean);
}
