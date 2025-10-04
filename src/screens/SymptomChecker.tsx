import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { 
  Card, 
  Title, 
  Paragraph, 
  Button, 
  Chip, 
  TextInput,
  List,
  ProgressBar,
  Divider
} from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store/store';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { addSymptom, removeSymptom, clearSymptoms, analyzeSymptoms } from '../store/slices/symptomCheckerSlice';
import { Condition, SymptomCheckerState } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import DisclaimerBanner from '../components/DisclaimerBanner';

const SymptomChecker: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedSymptoms, conditions, loading, error } = useSelector(
    (state: RootState) => state.symptomChecker as SymptomCheckerState
  );
  
  const [symptomInput, setSymptomInput] = useState('');
  
  const commonSymptoms = [
    'Headache', 'Fever', 'Cough', 'Sore throat', 'Runny nose',
    'Fatigue', 'Nausea', 'Dizziness', 'Chest pain', 'Shortness of breath',
    'Abdominal pain', 'Back pain', 'Joint pain', 'Muscle aches', 'Rash'
  ];

  const handleAddSymptom = () => {
    if (symptomInput.trim()) {
      dispatch(addSymptom(symptomInput.trim()));
      setSymptomInput('');
    }
  };

  const handleRemoveSymptom = (symptom: string) => {
    dispatch(removeSymptom(symptom));
  };

  const handleAnalyzeSymptoms = () => {
    if (selectedSymptoms.length === 0) {
      Alert.alert('No Symptoms', 'Please select at least one symptom to analyze.');
      return;
    }
    dispatch(analyzeSymptoms(selectedSymptoms));
  };

  const handleClearAll = () => {
    dispatch(clearSymptoms());
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return '#4CAF50';
    if (confidence >= 60) return '#FF9800';
    return '#F44336';
  };

  if (loading) {
    return <LoadingSpinner message="Analyzing your symptoms..." />;
  }

  if (error) {
    return (
      <ErrorMessage 
        message={error} 
        onRetry={() => dispatch(analyzeSymptoms(selectedSymptoms))}
      />
    );
  }

  return (
    <View style={styles.container}>
      <DisclaimerBanner />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Add Your Symptoms</Title>
            
            <View style={styles.inputContainer}>
              <TextInput
                label="Enter a symptom"
                value={symptomInput}
                onChangeText={setSymptomInput}
                onSubmitEditing={handleAddSymptom}
                style={styles.textInput}
                right={
                  <TextInput.Icon 
                    icon="plus" 
                    onPress={handleAddSymptom}
                    disabled={!symptomInput.trim()}
                  />
                }
              />
            </View>

            <Paragraph style={styles.subtitle}>Or select from common symptoms:</Paragraph>
            
            <View style={styles.chipContainer}>
              {commonSymptoms.map((symptom: string) => (
                <Chip
                  key={symptom}
                  style={styles.chip}
                  onPress={() => dispatch(addSymptom(symptom))}
                  disabled={selectedSymptoms.includes(symptom)}
                >
                  {symptom}
                </Chip>
              ))}
            </View>
          </Card.Content>
        </Card>

        {selectedSymptoms.length > 0 && (
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.selectedHeader}>
                <Title style={styles.sectionTitle}>Selected Symptoms</Title>
                <Button mode="text" onPress={handleClearAll} textColor="#F44336">
                  Clear All
                </Button>
              </View>
              
              <View style={styles.selectedChipContainer}>
                {selectedSymptoms.map((symptom: string) => (
                  <Chip
                    key={symptom}
                    style={[styles.chip, styles.selectedChip]}
                    onClose={() => handleRemoveSymptom(symptom)}
                    closeIcon="close"
                  >
                    {symptom}
                  </Chip>
                ))}
              </View>

              <Button
                mode="contained"
                onPress={handleAnalyzeSymptoms}
                style={styles.analyzeButton}
                icon="search"
              >
                Analyze Symptoms
              </Button>
            </Card.Content>
          </Card>
        )}

        {conditions.length > 0 && (
          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.sectionTitle}>Possible Conditions</Title>
              <Paragraph style={styles.resultsSubtitle}>
                Based on your symptoms, here are some possible conditions:
              </Paragraph>
              
              {conditions.map((condition: Condition, index: number) => (
                <View key={condition.id}>
                  <List.Item
                    title={condition.name}
                    description={condition.description}
                    left={(props) => (
                      <Icon 
                        {...props} 
                        name="medical-services" 
                        size={24} 
                        color={getConfidenceColor(condition.confidence)}
                      />
                    )}
                    right={() => (
                      <View style={styles.confidenceContainer}>
                        <Paragraph style={styles.confidenceText}>
                          {condition.confidence}%
                        </Paragraph>
                        <ProgressBar
                          progress={condition.confidence / 100}
                          color={getConfidenceColor(condition.confidence)}
                          style={styles.progressBar}
                        />
                      </View>
                    )}
                  />
                  
                  {condition.recommendations && condition.recommendations.length > 0 && (
                    <View style={styles.recommendationsContainer}>
                      <Paragraph style={styles.recommendationsTitle}>
                        Recommendations:
                      </Paragraph>
                      {condition.recommendations.map((rec: string, recIndex: number) => (
                        <Paragraph key={recIndex} style={styles.recommendation}>
                          • {rec}
                        </Paragraph>
                      ))}
                    </View>
                  )}
                  
                  {index < conditions.length - 1 && <Divider style={styles.divider} />}
                </View>
              ))}
              
              <View style={styles.warningContainer}>
                <Icon name="warning" size={20} color="#FF9800" />
                <Paragraph style={styles.warningText}>
                  These are suggestions only. Please consult a healthcare professional for proper diagnosis and treatment.
                </Paragraph>
              </View>
            </Card.Content>
          </Card>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  card: {
    margin: 16,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  textInput: {
    backgroundColor: '#fff',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  selectedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  selectedChipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  selectedChip: {
    backgroundColor: '#e3f2fd',
  },
  analyzeButton: {
    marginTop: 8,
  },
  resultsSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  confidenceContainer: {
    alignItems: 'center',
    minWidth: 60,
  },
  confidenceText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  progressBar: {
    width: 50,
    height: 4,
  },
  recommendationsContainer: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 8,
    borderRadius: 8,
  },
  recommendationsTitle: {
    fontWeight: 'bold',
    marginBottom: 8,
  },
  recommendation: {
    fontSize: 14,
    marginBottom: 4,
  },
  divider: {
    marginVertical: 16,
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff3cd',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  warningText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 12,
    color: '#856404',
  },
});

export default SymptomChecker;