import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { searchDrug } from '../services/openFdaService';
import { Drug } from '../types';
import { colors } from '../utils/colors';

export const DrugLookupScreen: React.FC = () => {
  const [query, setQuery] = useState('');
  const [drugs, setDrugs] = useState<Drug[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const results = await searchDrug(query);
    setDrugs(results);
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <TextInput
          style={styles.input}
          placeholder="Enter drug name..."
          placeholderTextColor={colors.textSecondary}
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>
      {loading && <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />}
      <ScrollView style={styles.results}>
        {drugs.map(drug => (
          <View key={drug.id} style={styles.card}>
            <Text style={styles.drugName}>{drug.name}</Text>
            <Text style={styles.genericName}>{drug.genericName}</Text>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Dosage</Text>
              <Text style={styles.sectionText}>{drug.dosage}</Text>
            </View>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Side Effects</Text>
              {drug.sideEffects.slice(0, 3).map((effect, i) => (
                <Text key={i} style={styles.listItem}>• {effect}</Text>
              ))}
            </View>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Interactions</Text>
              {drug.interactions.slice(0, 2).map((interaction, i) => (
                <Text key={i} style={styles.listItem}>• {interaction}</Text>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchBar: { flexDirection: 'row', padding: 16, gap: 8 },
  input: { flex: 1, backgroundColor: colors.surface, color: colors.text, padding: 12, borderRadius: 12, fontSize: 16, borderWidth: 1, borderColor: colors.border },
  searchButton: { backgroundColor: colors.primary, paddingHorizontal: 24, justifyContent: 'center', borderRadius: 12 },
  searchButtonText: { color: colors.secondary, fontWeight: 'bold', fontSize: 16 },
  loader: { marginTop: 40 },
  results: { flex: 1, paddingHorizontal: 16 },
  card: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, marginBottom: 16, borderWidth: 1, borderColor: colors.border },
  drugName: { fontSize: 20, fontWeight: 'bold', color: colors.text, marginBottom: 4 },
  genericName: { fontSize: 14, color: colors.textSecondary, marginBottom: 16 },
  section: { marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: colors.primary, marginBottom: 6 },
  sectionText: { color: colors.textSecondary, fontSize: 14, lineHeight: 20 },
  listItem: { color: colors.textSecondary, fontSize: 14, marginBottom: 4 },
});
