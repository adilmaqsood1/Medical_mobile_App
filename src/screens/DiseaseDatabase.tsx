import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { 
  Card, 
  Title, 
  Paragraph, 
  TextInput,
  Button,
  Chip,
  List,
  Divider,
  Portal,
  Modal
} from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store/store';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { setSearchQuery, selectDisease, clearDiseaseSelection, lookupDisease } from '../store/slices/diseaseSlice';
import DisclaimerBanner from '../components/DisclaimerBanner';
import LoadingSpinner from '../components/LoadingSpinner';
import { Disease, DiseaseState } from '../types';
import ErrorMessage from '../components/ErrorMessage';

const DiseaseDatabase: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { searchQuery, diseases: searchResults, selectedDisease, loading, error } = useSelector(
    (state: RootState) => state.disease as DiseaseState
  );
  
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Categories', icon: 'list' },
    { id: 'infectious', label: 'Infectious', icon: 'bug-report' },
    { id: 'chronic', label: 'Chronic', icon: 'schedule' },
    { id: 'cardiovascular', label: 'Heart & Circulation', icon: 'favorite' },
    { id: 'respiratory', label: 'Respiratory', icon: 'air' },
    { id: 'neurological', label: 'Neurological', icon: 'psychology' },
    { id: 'digestive', label: 'Digestive', icon: 'restaurant' },
    { id: 'endocrine', label: 'Hormonal', icon: 'science' },
    { id: 'musculoskeletal', label: 'Bones & Muscles', icon: 'accessibility' },
  ];

  useEffect(() => {
    if (searchQuery.trim()) {
      const timeoutId = setTimeout(() => {
        dispatch(lookupDisease(searchQuery));
      }, 500);
      return () => clearTimeout(timeoutId);
    }
  }, [searchQuery, selectedCategory, dispatch]);

  const handleSearch = (query: string) => {
    dispatch(setSearchQuery(query));
  };

  const handleDiseaseSelect = (disease: any) => {
    dispatch(selectDisease(disease));
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    dispatch(clearDiseaseSelection());
  };

  const getSeverityColor = (severity?: string) => {
    if (!severity) return '#666';
    switch (severity.toLowerCase()) {
      case 'mild':
        return '#4CAF50';
      case 'moderate':
        return '#FF9800';
      case 'severe':
        return '#F44336';
      default:
        return '#666';
    }
  };

  const getPrevalenceIcon = (prevalence?: string) => {
    if (!prevalence) return 'help';
    switch (prevalence.toLowerCase()) {
      case 'common':
        return 'trending-up';
      case 'uncommon':
        return 'trending-flat';
      case 'rare':
        return 'trending-down';
      default:
        return 'help';
    }
  };

  const renderDiseaseItem = ({ item }: { item: any }) => (
    <Card style={styles.diseaseCard} onPress={() => handleDiseaseSelect(item)}>
      <Card.Content>
        <View style={styles.diseaseHeader}>
          <View style={styles.diseaseTitleContainer}>
            <Title style={styles.diseaseTitle}>{item.name}</Title>
            <View style={styles.diseaseMetadata}>
              <Chip 
                icon={getPrevalenceIcon(item.prevalence)}
                style={[styles.prevalenceChip, { backgroundColor: getSeverityColor(item.severity) }]}
                textStyle={styles.chipText}
              >
                {item.prevalence}
              </Chip>
              <Chip 
                icon="category"
                style={styles.categoryChip}
              >
                {item.category}
              </Chip>
            </View>
          </View>
        </View>
        
        <Paragraph style={styles.diseaseDescription} numberOfLines={3}>
          {item.description}
        </Paragraph>
        
        <View style={styles.diseaseFooter}>
          <View style={styles.symptomsPreview}>
            <Icon name="warning" size={16} color="#666" />
            <Paragraph style={styles.symptomsText}>
              {item.symptoms.slice(0, 3).join(', ')}
              {item.symptoms.length > 3 && '...'}
            </Paragraph>
          </View>
          
          <Button mode="text" onPress={() => handleDiseaseSelect(item)}>
            Learn More
          </Button>
        </View>
      </Card.Content>
    </Card>
  );

  const filteredResults = selectedCategory === 'all' 
    ? searchResults 
    : searchResults.filter((disease: Disease) => disease.category === selectedCategory);

  return (
    <View style={styles.container}>
      <DisclaimerBanner />
      
      <View style={styles.header}>
        <Title style={styles.headerTitle}>Disease Database</Title>
        <Paragraph style={styles.headerSubtitle}>
          Search our comprehensive medical encyclopedia
        </Paragraph>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          label="Search diseases, conditions, or symptoms..."
          value={searchQuery}
          onChangeText={handleSearch}
          style={styles.searchInput}
          left={<TextInput.Icon icon="search" />}
          right={
            searchQuery ? (
              <TextInput.Icon 
                icon="close" 
                onPress={() => handleSearch('')} 
              />
            ) : undefined
          }
        />
      </View>

      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        {categories.map((category: { id: string; label: string; icon: string }) => (
          <Chip
            key={category.id}
            selected={selectedCategory === category.id}
            onPress={() => setSelectedCategory(category.id)}
            style={styles.categoryFilterChip}
            icon={category.icon}
          >
            {category.label}
          </Chip>
        ))}
      </ScrollView>

      {loading && <LoadingSpinner message="Searching diseases..." />}

      {error && (
        <ErrorMessage 
          message={error} 
          onRetry={() => dispatch(lookupDisease(searchQuery))} 
        />
      )}

      {!loading && !error && (
        <View style={styles.resultsContainer}>
          {searchQuery.trim() === '' ? (
            <View style={styles.welcomeContainer}>
              <Icon name="local-hospital" size={64} color="#6200ee" />
              <Title style={styles.welcomeTitle}>Medical Encyclopedia</Title>
              <Paragraph style={styles.welcomeText}>
                Search for diseases, conditions, and medical information. 
                Our database contains detailed information about symptoms, 
                treatments, and prevention methods.
              </Paragraph>
              
              <View style={styles.featuresContainer}>
                <View style={styles.featureItem}>
                  <Icon name="search" size={24} color="#6200ee" />
                  <Paragraph style={styles.featureText}>Comprehensive Search</Paragraph>
                </View>
                <View style={styles.featureItem}>
                  <Icon name="category" size={24} color="#6200ee" />
                  <Paragraph style={styles.featureText}>Categorized Information</Paragraph>
                </View>
                <View style={styles.featureItem}>
                  <Icon name="psychology" size={24} color="#6200ee" />
                  <Paragraph style={styles.featureText}>AI-Powered Explanations</Paragraph>
                </View>
              </View>
            </View>
          ) : filteredResults.length === 0 ? (
            <View style={styles.noResultsContainer}>
              <Icon name="search-off" size={64} color="#ccc" />
              <Title style={styles.noResultsTitle}>No Results Found</Title>
              <Paragraph style={styles.noResultsText}>
                No diseases found matching "{searchQuery}". 
                Try different keywords or browse by category.
              </Paragraph>
            </View>
          ) : (
            <FlatList
              data={filteredResults}
              renderItem={renderDiseaseItem}
              keyExtractor={(item) => item.id}
              style={styles.resultsList}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.resultsContent}
            />
          )}
        </View>
      )}

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={handleCloseModal}
          contentContainerStyle={styles.modal}
        >
          {selectedDisease && (
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalHeader}>
                <Title style={styles.modalTitle}>{selectedDisease.name}</Title>
                <Button mode="text" onPress={handleCloseModal}>
                  <Icon name="close" size={20} />
                </Button>
              </View>

              <View style={styles.diseaseMetadata}>
                <Chip 
                  icon={getPrevalenceIcon(selectedDisease.prevalence)}
                  style={[styles.prevalenceChip, { backgroundColor: getSeverityColor(selectedDisease.severity) }]}
                  textStyle={styles.chipText}
                >
                  {selectedDisease.prevalence} • {selectedDisease.severity}
                </Chip>
                <Chip 
                  icon="category"
                  style={styles.categoryChip}
                >
                  {selectedDisease.category}
                </Chip>
              </View>

              <Paragraph style={styles.diseaseDescription}>
                {selectedDisease.description}
              </Paragraph>

              <Divider style={styles.sectionDivider} />

              <View style={styles.section}>
                <Title style={styles.sectionTitle}>
                  <Icon name="warning" size={20} color="#F44336" /> Symptoms
                </Title>
                {selectedDisease.symptoms.map((symptom: string, index: number) => (
                  <List.Item
                    key={index}
                    title={symptom}
                    left={(props) => <List.Icon {...props} icon="fiber-manual-record" />}
                    titleStyle={styles.listItemTitle}
                  />
                ))}
              </View>

              <Divider style={styles.sectionDivider} />

              <View style={styles.section}>
                <Title style={styles.sectionTitle}>
                  <Icon name="healing" size={20} color="#4CAF50" /> Treatment Options
                </Title>
                {selectedDisease.treatments?.map((treatment: string, index: number) => (
                  <List.Item
                    key={index}
                    title={treatment}
                    left={(props) => <List.Icon {...props} icon="fiber-manual-record" />}
                    titleStyle={styles.listItemTitle}
                  />
                ))}
              </View>

              <Divider style={styles.sectionDivider} />

              <View style={styles.section}>
                <Title style={styles.sectionTitle}>
                  <Icon name="shield" size={20} color="#2196F3" /> Prevention
                </Title>
                {selectedDisease.prevention?.map((prevention: string, index: number) => (
                  <List.Item
                    key={index}
                    title={prevention}
                    left={(props) => <List.Icon {...props} icon="fiber-manual-record" />}
                    titleStyle={styles.listItemTitle}
                  />
                ))}
              </View>

              {selectedDisease.aiExplanation && (
                <>
                  <Divider style={styles.sectionDivider} />
                  <View style={styles.section}>
                    <Title style={styles.sectionTitle}>
                      <Icon name="psychology" size={20} color="#9C27B0" /> AI Explanation
                    </Title>
                    <Card style={styles.aiExplanationCard}>
                      <Card.Content>
                        <Paragraph style={styles.aiExplanationText}>
                          {selectedDisease.aiExplanation}
                        </Paragraph>
                      </Card.Content>
                    </Card>
                  </View>
                </>
              )}

              <View style={styles.modalFooter}>
                <Button mode="contained" onPress={handleCloseModal}>
                  Close
                </Button>
              </View>
            </ScrollView>
          )}
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#666',
    marginTop: 4,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#fff',
  },
  searchInput: {
    backgroundColor: '#f8f9fa',
  },
  categoriesContainer: {
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  categoriesContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  categoryFilterChip: {
    marginRight: 8,
  },
  resultsContainer: {
    flex: 1,
  },
  welcomeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
  },
  featuresContainer: {
    width: '100%',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  featureText: {
    fontSize: 16,
    marginLeft: 12,
    color: '#333',
  },
  noResultsContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  noResultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  resultsList: {
    flex: 1,
  },
  resultsContent: {
    padding: 16,
  },
  diseaseCard: {
    marginBottom: 12,
  },
  diseaseHeader: {
    marginBottom: 12,
  },
  diseaseTitleContainer: {
    flex: 1,
  },
  diseaseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  diseaseMetadata: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  prevalenceChip: {
    height: 28,
  },
  categoryChip: {
    height: 28,
    backgroundColor: '#E3F2FD',
  },
  chipText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  diseaseDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  diseaseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  symptomsPreview: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  symptomsText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
    flex: 1,
  },
  modal: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 8,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingBottom: 12,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
  },
  section: {
    padding: 20,
    paddingTop: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionDivider: {
    marginHorizontal: 20,
  },
  listItemTitle: {
    fontSize: 14,
  },
  aiExplanationCard: {
    backgroundColor: '#F3E5F5',
  },
  aiExplanationText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  modalFooter: {
    padding: 20,
    alignItems: 'center',
  },
});

export default DiseaseDatabase;