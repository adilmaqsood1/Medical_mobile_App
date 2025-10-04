import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { 
  Card, 
  Title, 
  Paragraph, 
  Button, 
  TextInput,
  List,
  Divider,
  Chip
} from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store/store';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { lookupDrug, setSearchQuery, selectDrug, clearDrugs, clearDrugSelection } from '../store/slices/drugLookupSlice';
import { Drug, DrugLookupState } from '../types';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import DisclaimerBanner from '../components/DisclaimerBanner';

const DrugLookup: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { searchQuery, drugs, selectedDrug, loading, error } = useSelector(
    (state: RootState) => state.drugLookup as DrugLookupState
  );

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      Alert.alert('Search Required', 'Please enter a drug name to search.');
      return;
    }
    dispatch(lookupDrug(searchQuery.trim()));
  };

  const handleDrugSelect = (drug: any) => {
    dispatch(selectDrug(drug));
  };

  const handleClearSearch = () => {
    dispatch(clearDrugs());
    dispatch(setSearchQuery(''));
  };

  const renderDrugList = () => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.searchHeader}>
          <Title style={styles.sectionTitle}>Search Results</Title>
          <Button mode="text" onPress={handleClearSearch} textColor="#F44336">
            Clear
          </Button>
        </View>
        
        {drugs.map((drug: Drug, index: number) => (
          <List.Item
            key={drug.id}
            title={drug.name}
            description={drug.genericName || 'Generic name not available'}
            left={(props) => (
              <Icon {...props} name="medication" size={24} color="#2196F3" />
            )}
            right={(props) => (
              <Icon {...props} name="chevron-right" size={24} color="#666" />
            )}
            onPress={() => handleDrugSelect(drug)}
            style={styles.drugItem}
          />
        ))}
      </Card.Content>
    </Card>
  );

  const renderDrugDetails = () => {
    if (!selectedDrug) return null;

    return (
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.drugHeader}>
            <Title style={styles.drugName}>{selectedDrug.name}</Title>
            <Button 
              mode="text" 
              onPress={() => dispatch(clearDrugSelection())}
              textColor="#666"
            >
              Back to Results
            </Button>
          </View>

          {selectedDrug.genericName && (
            <View style={styles.section}>
              <Paragraph style={styles.sectionLabel}>Generic Name:</Paragraph>
              <Paragraph style={styles.sectionContent}>{selectedDrug.genericName}</Paragraph>
            </View>
          )}

          {selectedDrug.brandNames && selectedDrug.brandNames.length > 0 && (
            <View style={styles.section}>
              <Paragraph style={styles.sectionLabel}>Brand Names:</Paragraph>
              <View style={styles.chipContainer}>
                {selectedDrug.brandNames.map((brand: string, index: number) => (
                  <Chip key={index} style={styles.brandChip}>{brand}</Chip>
                ))}
              </View>
            </View>
          )}

          {selectedDrug.description && (
            <View style={styles.section}>
              <Paragraph style={styles.sectionLabel}>Description:</Paragraph>
              <Paragraph style={styles.sectionContent}>{selectedDrug.description}</Paragraph>
            </View>
          )}

          {selectedDrug.dosage && (
            <View style={styles.section}>
              <List.Item
                title="Dosage Information"
                description={selectedDrug.dosage}
                left={(props) => (
                  <Icon {...props} name="schedule" size={24} color="#4CAF50" />
                )}
              />
            </View>
          )}

          {selectedDrug.sideEffects && selectedDrug.sideEffects.length > 0 && (
            <View style={styles.section}>
              <List.Item
                title="Side Effects"
                left={(props) => (
                  <Icon {...props} name="warning" size={24} color="#FF9800" />
                )}
              />
              <View style={styles.listContent}>
                {selectedDrug.sideEffects.slice(0, 5).map((effect: string, index: number) => (
                  <Paragraph key={index} style={styles.listItem}>• {effect}</Paragraph>
                ))}
                {selectedDrug.sideEffects.length > 5 && (
                  <Paragraph style={styles.moreItems}>
                    ... and {selectedDrug.sideEffects.length - 5} more
                  </Paragraph>
                )}
              </View>
            </View>
          )}

          {selectedDrug.interactions && selectedDrug.interactions.length > 0 && (
            <View style={styles.section}>
              <List.Item
                title="Drug Interactions"
                left={(props) => (
                  <Icon {...props} name="error" size={24} color="#F44336" />
                )}
              />
              <View style={styles.listContent}>
                {selectedDrug.interactions.slice(0, 5).map((interaction: string, index: number) => (
                  <Paragraph key={index} style={styles.listItem}>• {interaction}</Paragraph>
                ))}
                {selectedDrug.interactions.length > 5 && (
                  <Paragraph style={styles.moreItems}>
                    ... and {selectedDrug.interactions.length - 5} more
                  </Paragraph>
                )}
              </View>
            </View>
          )}

          {selectedDrug.warnings && selectedDrug.warnings.length > 0 && (
            <View style={styles.section}>
              <List.Item
                title="Warnings & Precautions"
                left={(props) => (
                  <Icon {...props} name="report-problem" size={24} color="#E91E63" />
                )}
              />
              <View style={styles.listContent}>
                {selectedDrug.warnings.slice(0, 3).map((warning: string, index: number) => (
                  <Paragraph key={index} style={styles.listItem}>• {warning}</Paragraph>
                ))}
                {selectedDrug.warnings.length > 3 && (
                  <Paragraph style={styles.moreItems}>
                    ... and {selectedDrug.warnings.length - 3} more
                  </Paragraph>
                )}
              </View>
            </View>
          )}

          <View style={styles.warningContainer}>
            <Icon name="info" size={20} color="#2196F3" />
            <Paragraph style={styles.warningText}>
              Always consult your healthcare provider or pharmacist before taking any medication. 
              This information is for educational purposes only.
            </Paragraph>
          </View>
        </Card.Content>
      </Card>
    );
  };

  if (loading) {
    return <LoadingSpinner message="Searching drug information..." />;
  }

  if (error) {
    return (
      <ErrorMessage 
        message={error} 
        onRetry={() => dispatch(lookupDrug(searchQuery))}
      />
    );
  }

  return (
    <View style={styles.container}>
      <DisclaimerBanner />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.sectionTitle}>Drug Information Lookup</Title>
            
            <View style={styles.searchContainer}>
              <TextInput
                label="Enter drug name"
                value={searchQuery}
                onChangeText={(text) => dispatch(setSearchQuery(text))}
                onSubmitEditing={handleSearch}
                style={styles.searchInput}
                right={
                  <TextInput.Icon 
                    icon="magnify" 
                    onPress={handleSearch}
                    disabled={!searchQuery.trim()}
                  />
                }
              />
              
              <Button
                mode="contained"
                onPress={handleSearch}
                style={styles.searchButton}
                disabled={!searchQuery.trim()}
                icon="search"
              >
                Search
              </Button>
            </View>

            <Paragraph style={styles.searchHint}>
              Search for prescription or over-the-counter medications to get detailed information 
              about dosages, side effects, and interactions.
            </Paragraph>
          </Card.Content>
        </Card>

        {selectedDrug ? renderDrugDetails() : drugs.length > 0 && renderDrugList()}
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
  searchContainer: {
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  searchButton: {
    alignSelf: 'flex-start',
  },
  searchHint: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
  },
  searchHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  drugItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  drugHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  drugName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
    flex: 1,
  },
  section: {
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  sectionContent: {
    fontSize: 14,
    lineHeight: 20,
    color: '#666',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  brandChip: {
    backgroundColor: '#e3f2fd',
  },
  listContent: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  listItem: {
    fontSize: 14,
    marginBottom: 4,
    color: '#666',
  },
  moreItems: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#999',
    marginTop: 8,
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#e3f2fd',
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  warningText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 12,
    color: '#1565c0',
  },
});

export default DrugLookup;