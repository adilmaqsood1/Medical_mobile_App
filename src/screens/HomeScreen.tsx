import React from 'react';
import { View, Text, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import { FeatureCard } from '../components/FeatureCard';
import { colors } from '../utils/colors';

export const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const features = [
    { title: 'Symptom Checker', icon: 'https://d64gsuwffb70l.cloudfront.net/68e2814dd478a1d0f716c96c_1759674784276_d9214d85.webp', screen: 'SymptomChecker' },
    { title: 'Drug Lookup', icon: 'https://d64gsuwffb70l.cloudfront.net/68e2814dd478a1d0f716c96c_1759674788611_3c82e1e3.webp', screen: 'DrugLookup' },
    { title: 'AI Chatbot', icon: 'https://d64gsuwffb70l.cloudfront.net/68e2814dd478a1d0f716c96c_1759674792761_5a2bcaea.webp', screen: 'Chatbot' },
    { title: 'Vitals Tracker', icon: 'https://d64gsuwffb70l.cloudfront.net/68e2814dd478a1d0f716c96c_1759674797662_4a42505f.webp', screen: 'Vitals' },
  ];

  return (
    <ScrollView style={styles.container}>
      <ImageBackground
        source={{ uri: 'https://d64gsuwffb70l.cloudfront.net/68e2814dd478a1d0f716c96c_1759674774370_f243257b.webp' }}
        style={styles.hero}
        imageStyle={{ opacity: 0.3 }}
      >
        <Text style={styles.heroTitle}>Welcome to MediAssist AI</Text>
        <Text style={styles.heroSubtitle}>Your health, powered by AI</Text>
      </ImageBackground>
      <View style={styles.grid}>
        {features.map((feature, index) => (
          <View key={index} style={styles.cardWrapper}>
            <FeatureCard
              title={feature.title}
              icon={feature.icon}
              onPress={() => navigation.navigate(feature.screen)}
            />
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  hero: { height: 200, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.secondary },
  heroTitle: { fontSize: 28, fontWeight: 'bold', color: colors.text, marginBottom: 8 },
  heroSubtitle: { fontSize: 16, color: colors.textSecondary },
  grid: { flexDirection: 'row', flexWrap: 'wrap', padding: 16 },
  cardWrapper: { width: '50%', padding: 8 },
});
