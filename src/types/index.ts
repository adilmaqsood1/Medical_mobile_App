// Core types for MediAssistAI application

export interface Symptom {
  id: string;
  name: string;
  description?: string;
  severity?: 'mild' | 'moderate' | 'severe';
}

export interface Condition {
  id: string;
  name: string;
  description: string;
  confidence: number;
  symptoms: string[];
  recommendations?: string[];
}

export interface Drug {
  id: string;
  name: string;
  genericName?: string;
  brandNames?: string[];
  dosage?: string;
  sideEffects?: string[];
  interactions?: string[];
  warnings?: string[];
  description?: string;
}

export interface Disease {
  id: string;
  name: string;
  description: string;
  symptoms: string[];
  causes?: string[];
  treatments?: string[];
  prevention?: string[];
  severity?: 'mild' | 'moderate' | 'severe' | 'critical';
  category?: string;
  prevalence?: string;
  aiExplanation?: string;
}

export interface VitalReading {
  id: string;
  type: 'weight' | 'blood_pressure' | 'glucose' | 'heart_rate';
  value: number;
  displayValue: string;
  timestamp: string;
  notes?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship?: string;
  specialty?: string;
  address?: string;
  notes?: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface SymptomCheckerState {
  symptoms: Symptom[];
  selectedSymptoms: string[];
  conditions: Condition[];
  loading: boolean;
  error: string | null;
}

export interface DrugLookupState {
  searchQuery: string;
  drugs: Drug[];
  selectedDrug: Drug | null;
  loading: boolean;
  error: string | null;
}

export interface DiseaseState {
  searchQuery: string;
  diseases: Disease[];
  selectedDisease: Disease | null;
  loading: boolean;
  error: string | null;
}

export interface ChatbotState {
  messages: ChatMessage[];
  loading: boolean;
  error: string | null;
}

export interface VitalsState {
  readings: VitalReading[];
  loading: boolean;
  error: string | null;
}

export interface RootState {
  symptomChecker: SymptomCheckerState;
  drugLookup: DrugLookupState;
  disease: DiseaseState;
  chatbot: ChatbotState;
  vitals: VitalsState;
}