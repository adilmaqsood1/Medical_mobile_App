import axios from 'axios';
import { Drug, Condition, Disease } from '../types';

// API Configuration
const OPENFDA_BASE_URL = 'https://api.fda.gov/drug';
const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium';

// Mock data for fallback when APIs are not available
const mockDrugs: Drug[] = [
  {
    id: '1',
    name: 'Aspirin',
    genericName: 'acetylsalicylic acid',
    brandNames: ['Bayer', 'Bufferin'],
    dosage: '325mg-650mg every 4-6 hours as needed',
    sideEffects: ['Stomach upset', 'Heartburn', 'Drowsiness'],
    interactions: ['Warfarin', 'Ibuprofen'],
    warnings: ['Do not exceed 4000mg in 24 hours', 'Consult doctor if pregnant'],
    description: 'Pain reliever and fever reducer'
  },
  {
    id: '2',
    name: 'Ibuprofen',
    genericName: 'ibuprofen',
    brandNames: ['Advil', 'Motrin'],
    dosage: '200mg-400mg every 4-6 hours as needed',
    sideEffects: ['Stomach upset', 'Dizziness', 'Headache'],
    interactions: ['Aspirin', 'Blood thinners'],
    warnings: ['Take with food', 'Do not exceed recommended dose'],
    description: 'Nonsteroidal anti-inflammatory drug (NSAID)'
  }
];

const mockConditions: Condition[] = [
  {
    id: '1',
    name: 'Common Cold',
    description: 'A viral infection of the upper respiratory tract',
    confidence: 85,
    symptoms: ['runny nose', 'cough', 'sore throat'],
    recommendations: ['Rest', 'Drink fluids', 'Use throat lozenges']
  },
  {
    id: '2',
    name: 'Seasonal Allergies',
    description: 'Allergic reaction to airborne substances',
    confidence: 70,
    symptoms: ['runny nose', 'sneezing', 'itchy eyes'],
    recommendations: ['Avoid allergens', 'Use antihistamines', 'Consider allergy testing']
  }
];

const mockDiseases: Disease[] = [
  {
    id: '1',
    name: 'Hypertension',
    description: 'High blood pressure condition affecting cardiovascular system',
    symptoms: ['Headaches', 'Shortness of breath', 'Chest pain'],
    causes: ['Poor diet', 'Lack of exercise', 'Stress', 'Genetics'],
    treatments: ['Lifestyle changes', 'Medication', 'Regular monitoring'],
    prevention: ['Healthy diet', 'Regular exercise', 'Stress management'],
    severity: 'moderate'
  },
  {
    id: '2',
    name: 'Type 2 Diabetes',
    description: 'Metabolic disorder characterized by high blood sugar levels',
    symptoms: ['Increased thirst', 'Frequent urination', 'Fatigue', 'Blurred vision'],
    causes: ['Insulin resistance', 'Genetics', 'Obesity', 'Sedentary lifestyle'],
    treatments: ['Diet modification', 'Exercise', 'Medication', 'Blood sugar monitoring'],
    prevention: ['Maintain healthy weight', 'Regular physical activity', 'Balanced diet'],
    severity: 'moderate'
  }
];

// OpenFDA Drug Search
export const searchDrug = async (drugName: string): Promise<Drug[]> => {
  try {
    const response = await axios.get(
      `${OPENFDA_BASE_URL}/label.json?search=openfda.brand_name:"${drugName}"&limit=5`
    );
    
    if (response.data.results) {
      return response.data.results.map((result: any, index: number) => ({
        id: index.toString(),
        name: result.openfda?.brand_name?.[0] || drugName,
        genericName: result.openfda?.generic_name?.[0] || '',
        brandNames: result.openfda?.brand_name || [],
        dosage: result.dosage_and_administration?.[0] || 'Consult healthcare provider',
        sideEffects: result.adverse_reactions || [],
        interactions: result.drug_interactions || [],
        warnings: result.warnings || [],
        description: result.description?.[0] || 'No description available'
      }));
    }
    
    // Fallback to mock data
    return mockDrugs.filter(drug => 
      drug.name.toLowerCase().includes(drugName.toLowerCase())
    );
  } catch (error) {
    console.warn('OpenFDA API unavailable, using mock data');
    return mockDrugs.filter(drug => 
      drug.name.toLowerCase().includes(drugName.toLowerCase())
    );
  }
};

// Symptom Checker (Mock implementation - Infermedica requires API key)
export const checkSymptoms = async (symptoms: string[]): Promise<Condition[]> => {
  try {
    // This would normally call Infermedica API
    // For now, return mock data based on symptoms
    await new Promise(resolve => setTimeout(() => resolve(undefined), 1000)); // Simulate API delay
    
    return mockConditions.filter(condition =>
      symptoms.some(symptom =>
        condition.symptoms.some(conditionSymptom =>
          conditionSymptom.toLowerCase().includes(symptom.toLowerCase())
        )
      )
    );
  } catch (error) {
    console.warn('Symptom checker API unavailable, using mock data');
    return mockConditions;
  }
};

// Disease Search
export const searchDisease = async (diseaseName: string): Promise<Disease[]> => {
  try {
    // This would normally call WHO API or Disease.sh API
    await new Promise(resolve => setTimeout(() => resolve(undefined), 800)); // Simulate API delay
    
    return mockDiseases.filter(disease =>
      disease.name.toLowerCase().includes(diseaseName.toLowerCase())
    );
  } catch (error) {
    console.warn('Disease API unavailable, using mock data');
    return mockDiseases.filter(disease =>
      disease.name.toLowerCase().includes(diseaseName.toLowerCase())
    );
  }
};

// Hugging Face Chatbot
export const sendChatMessage = async (message: string): Promise<string> => {
  try {
    // Note: This requires a Hugging Face API token
    const response = await axios.post(
      HUGGINGFACE_API_URL,
      { inputs: message },
      {
        headers: {
          'Authorization': 'Bearer YOUR_HUGGINGFACE_TOKEN', // Replace with actual token
          'Content-Type': 'application/json',
        },
      }
    );
    
    return response.data.generated_text || response.data[0]?.generated_text || 'I apologize, but I cannot process your request at the moment.';
  } catch (error) {
    console.warn('Hugging Face API unavailable, using fallback response');
    
    // Simple rule-based fallback responses
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('pain') || lowerMessage.includes('hurt')) {
      return 'I understand you\'re experiencing pain. While I can provide general information, it\'s important to consult with a healthcare professional for proper diagnosis and treatment. Consider seeing a doctor if the pain persists or worsens.';
    }
    
    if (lowerMessage.includes('fever') || lowerMessage.includes('temperature')) {
      return 'Fever can be a sign of infection or illness. Monitor your temperature and consider seeing a healthcare provider if it\'s high (over 101°F/38.3°C) or persists. Stay hydrated and rest.';
    }
    
    if (lowerMessage.includes('medication') || lowerMessage.includes('drug')) {
      return 'For medication questions, please consult with your pharmacist or healthcare provider. They can provide specific guidance about dosages, interactions, and side effects based on your individual health needs.';
    }
    
    return 'Thank you for your question. While I can provide general health information, I recommend consulting with a qualified healthcare professional for personalized medical advice. Is there anything specific about general health topics I can help you understand better?';
  }
};