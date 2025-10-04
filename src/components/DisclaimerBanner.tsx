import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Banner, Text } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';

interface DisclaimerBannerProps {
  visible?: boolean;
  onDismiss?: () => void;
}

const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({ 
  visible = true, 
  onDismiss 
}) => {
  return (
    <Banner
      visible={visible}
      actions={onDismiss ? [{ label: 'Dismiss', onPress: onDismiss }] : []}
      icon={({ size }) => (
        <Icon name="warning" size={size} color="#ff6b35" />
      )}
      style={styles.banner}
      contentStyle={styles.bannerContent}
    >
      <Text style={styles.disclaimerText}>
        ⚠️ This app is not a substitute for professional medical advice. Always consult a healthcare provider.
      </Text>
    </Banner>
  );
};

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#fff3cd',
    borderBottomWidth: 1,
    borderBottomColor: '#ffeaa7',
  },
  bannerContent: {
    paddingVertical: 8,
  },
  disclaimerText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#856404',
    textAlign: 'center',
    flexWrap: 'wrap',
  },
});

export default DisclaimerBanner;