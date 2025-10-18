import { Condition, Symptom } from '../types';

// Mock symptom analysis - in production, use Infermedica API
export const analyzeSymptoms = async (symptoms: Symptom[]): Promise<Condition[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const selectedSymptoms = symptoms.filter(s => s.selected);
  
  if (selectedSymptoms.length === 0) {
    return [];
  }
  
  // Mock conditions based on symptoms
  return [
    {
      id: '1',
      name: 'Common Cold',
      probability: 75,
      severity: 'low',
      description: 'Viral infection of upper respiratory tract. Usually resolves in 7-10 days.',
    },
    {
      id: '2',
      name: 'Seasonal Allergies',
      probability: 60,
      severity: 'low',
      description: 'Allergic reaction to environmental triggers. Manageable with antihistamines.',
    },
    {
      id: '3',
      name: 'Influenza',
      probability: 45,
      severity: 'medium',
      description: 'Viral infection causing fever and body aches. Rest and fluids recommended.',
    },
    {
      id: '4',
      name: 'Sinusitis',
      probability: 30,
      severity: 'medium',
      description: 'Inflammation of sinus cavities. May require antibiotics if bacterial.',
    },
  ];
};
