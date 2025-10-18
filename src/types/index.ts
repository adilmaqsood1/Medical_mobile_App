export interface Symptom {
  id: string;
  name: string;
  selected: boolean;
}

export interface Condition {
  id: string;
  name: string;
  probability: number;
  severity: 'low' | 'medium' | 'high';
  description: string;
}

export interface Drug {
  id: string;
  name: string;
  genericName: string;
  dosage: string;
  sideEffects: string[];
  interactions: string[];
  warnings: string[];
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface VitalEntry {
  id: string;
  type: 'bloodPressure' | 'glucose' | 'weight' | 'heartRate';
  value: string;
  date: Date;
  notes?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
}
