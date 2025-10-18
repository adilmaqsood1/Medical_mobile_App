import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { analyzeSymptoms } from '../services/symptomService';
import { Symptom, Condition } from '../types';
import { colors } from '../utils/colors';

const SYMPTOMS: Symptom[] = [
  { id: '1', name: 'Fever', selected: false },
  { id: '2', name: 'Cough', selected: false },
  { id: '3', name: 'Headache', selected: false },
  { id: '4', name: 'Fatigue', selected: false },
  { id: '5', name: 'Sore Throat', selected: false },
  { id: '6', name: 'Runny Nose', selected: false },
];

export const SymptomCheckerScreen: React.FC = () => {
  const [symptoms, setSymptoms] = useState<Symptom[]>(SYMPTOMS);
  const [conditions, setConditions] = useState<Condition[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleSymptom = (id: string) => {
    setSymptoms(prev => prev.map(s => s.id === id ? { ...s, selected: !s.selected } : s));
  };

  const handleAnalyze = async () => {
    setLoading(true);
    const results = await analyzeSymptoms(symptoms);
    setConditions(results);
    setLoading(false);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return colors.error;
      case 'medium': return colors.warning;
      default: return colors.success;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Select Your Symptoms</Text>
      <View style={styles.grid}>
        {symptoms.map(symptom => (
          <TouchableOpacity
            key={symptom.id}
            style={[styles.symptomChip, symptom.selected && styles.selectedChip]}
            onPress={() => toggleSymptom(symptom.id)}
          >
            <Text style={[styles.chipText, symptom.selected && styles.selectedText]}>{symptom.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.button} onPress={handleAnalyze} disabled={loading}>
        {loading ? <ActivityIndicator color={colors.secondary} /> : <Text style={styles.buttonText}>Analyze</Text>}
      </TouchableOpacity>
      {conditions.map(condition => (
        <View key={condition.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.conditionName}>{condition.name}</Text>
            <View style={[styles.badge, { backgroundColor: getSeverityColor(condition.severity) }]}>
              <Text style={styles.badgeText}>{condition.probability}%</Text>
            </View>
          </View>
          <Text style={styles.description}>{condition.description}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: colors.text, marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 24 },
  symptomChip: { backgroundColor: colors.surface, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20, margin: 4, borderWidth: 1, borderColor: colors.border },
  selectedChip: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.textSecondary, fontSize: 14 },
  selectedText: { color: colors.secondary, fontWeight: 'bold' },
  button: { backgroundColor: colors.primary, padding: 16, borderRadius: 12, alignItems: 'center', marginBottom: 24 },
  buttonText: { color: colors.secondary, fontSize: 16, fontWeight: 'bold' },
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  conditionName: { fontSize: 18, fontWeight: 'bold', color: colors.text, flex: 1 },
  badge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  badgeText: { color: colors.text, fontSize: 12, fontWeight: 'bold' },
  description: { color: colors.textSecondary, fontSize: 14, lineHeight: 20 },
});
