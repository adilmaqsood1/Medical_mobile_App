import { Drug } from '../types';

const BASE_URL = 'https://api.fda.gov/drug';

export const searchDrug = async (drugName: string): Promise<Drug[]> => {
  try {
    const response = await fetch(
      `${BASE_URL}/label.json?search=openfda.brand_name:"${drugName}"&limit=5`
    );
    const data = await response.json();
    
    return data.results.map((item: any, index: number) => ({
      id: `drug-${index}`,
      name: item.openfda?.brand_name?.[0] || 'Unknown',
      genericName: item.openfda?.generic_name?.[0] || 'N/A',
      dosage: item.dosage_and_administration?.[0] || 'Consult healthcare provider',
      sideEffects: item.adverse_reactions || ['No data available'],
      interactions: item.drug_interactions || ['No data available'],
      warnings: item.warnings || ['Consult healthcare provider'],
    }));
  } catch (error) {
    console.error('OpenFDA API Error:', error);
    return getMockDrugs(drugName);
  }
};

const getMockDrugs = (name: string): Drug[] => [{
  id: '1',
  name: name,
  genericName: 'Generic Name',
  dosage: 'Take as directed by physician',
  sideEffects: ['Nausea', 'Dizziness', 'Headache'],
  interactions: ['Alcohol', 'Other medications'],
  warnings: ['Consult your doctor before use'],
}];
