import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Button, Divider } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DisclaimerBanner from '../components/DisclaimerBanner';

interface HomeProps {
  navigation: any;
}

const Home: React.FC<HomeProps> = ({ navigation }) => {
  const features = [
    {
      title: 'Symptom Checker',
      description: 'Analyze your symptoms and get potential condition insights',
      icon: 'healing',
      color: '#4CAF50',
      onPress: () => navigation.navigate('SymptomChecker'),
    },
    {
      title: 'Drug Information',
      description: 'Look up medication details, dosages, and interactions',
      icon: 'medication',
      color: '#2196F3',
      onPress: () => navigation.navigate('DrugLookup'),
    },
    {
      title: 'Disease Database',
      description: 'Search comprehensive disease information and explanations',
      icon: 'library-books',
      color: '#FF9800',
      onPress: () => navigation.navigate('DiseaseDatabase'),
    },
    {
      title: 'AI Health Assistant',
      description: 'Chat with our AI for health-related questions',
      icon: 'chat',
      color: '#9C27B0',
      onPress: () => navigation.navigate('Chatbot'),
    },
    {
      title: 'Vitals Tracking',
      description: 'Log and monitor your vital signs over time',
      icon: 'favorite',
      color: '#F44336',
      onPress: () => navigation.navigate('VitalsTracker'),
    },
    {
      title: 'Emergency Contacts',
      description: 'Quick access to emergency services and contacts',
      icon: 'emergency',
      color: '#E91E63',
      onPress: () => navigation.navigate('Emergency'),
    },
  ];

  return (
    <View style={styles.container}>
      <DisclaimerBanner />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Title style={styles.title}>MediAssistAI</Title>
          <Paragraph style={styles.subtitle}>
            Your AI-powered medical companion
          </Paragraph>
        </View>

        <Divider style={styles.divider} />

        <View style={styles.featuresContainer}>
          {features.map((feature: { title: string; description: string; icon: string; color: string; onPress: () => void }, index: number) => (
            <Card key={index} style={styles.featureCard} onPress={feature.onPress}>
              <Card.Content style={styles.cardContent}>
                <View style={styles.cardHeader}>
                  <Icon 
                    name={feature.icon} 
                    size={32} 
                    color={feature.color} 
                    style={styles.featureIcon}
                  />
                  <View style={styles.cardText}>
                    <Title style={styles.featureTitle}>{feature.title}</Title>
                    <Paragraph style={styles.featureDescription}>
                      {feature.description}
                    </Paragraph>
                  </View>
                </View>
                <Button 
                  mode="contained" 
                  onPress={feature.onPress}
                  buttonColor={feature.color}
                  style={styles.featureButton}
                  compact
                >
                  Open
                </Button>
              </Card.Content>
            </Card>
          ))}
        </View>

        <View style={styles.footer}>
          <Paragraph style={styles.footerText}>
            Remember: This app provides general information only. 
            Always consult healthcare professionals for medical advice.
          </Paragraph>
        </View>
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
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  divider: {
    marginVertical: 16,
  },
  featuresContainer: {
    padding: 16,
  },
  featureCard: {
    marginBottom: 16,
    elevation: 3,
    backgroundColor: '#fff',
  },
  cardContent: {
    padding: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureIcon: {
    marginRight: 16,
  },
  cardText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  featureButton: {
    alignSelf: 'flex-end',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#95a5a6',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default Home;