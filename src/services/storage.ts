import AsyncStorage from '@react-native-async-storage/async-storage';
import { VitalReading, EmergencyContact } from '../types';

// Storage keys
const VITALS_KEY = '@MediAssistAI:vitals';
const EMERGENCY_CONTACTS_KEY = '@MediAssistAI:emergency_contacts';

// Vitals Storage
export const saveVitalReading = async (reading: VitalReading): Promise<void> => {
  try {
    const existingReadings = await loadVitalReadings();
    const updatedReadings = [...existingReadings, reading];
    await AsyncStorage.setItem(VITALS_KEY, JSON.stringify(updatedReadings));
  } catch (error) {
    console.error('Error saving vital reading:', error);
    throw new Error('Failed to save vital reading');
  }
};

export const loadVitalReadings = async (): Promise<VitalReading[]> => {
  try {
    const data = await AsyncStorage.getItem(VITALS_KEY);
    if (data) {
      const readings = JSON.parse(data);
      // Convert timestamp strings back to Date objects
      return readings.map((reading: any) => ({
        ...reading,
        timestamp: new Date(reading.timestamp),
      }));
    }
    return [];
  } catch (error) {
    console.error('Error loading vital readings:', error);
    return [];
  }
};

export const deleteVitalReading = async (readingId: string): Promise<void> => {
  try {
    const existingReadings = await loadVitalReadings();
    const updatedReadings = existingReadings.filter(reading => reading.id !== readingId);
    await AsyncStorage.setItem(VITALS_KEY, JSON.stringify(updatedReadings));
  } catch (error) {
    console.error('Error deleting vital reading:', error);
    throw new Error('Failed to delete vital reading');
  }
};

export const getVitalsByType = async (type: VitalReading['type']): Promise<VitalReading[]> => {
  try {
    const allReadings = await loadVitalReadings();
    return allReadings.filter(reading => reading.type === type);
  } catch (error) {
    console.error('Error getting vitals by type:', error);
    return [];
  }
};

// Emergency Contacts Storage
export const saveEmergencyContact = async (contact: EmergencyContact): Promise<void> => {
  try {
    const existingContacts = await loadEmergencyContacts();
    const updatedContacts = [...existingContacts, contact];
    await AsyncStorage.setItem(EMERGENCY_CONTACTS_KEY, JSON.stringify(updatedContacts));
  } catch (error) {
    console.error('Error saving emergency contact:', error);
    throw new Error('Failed to save emergency contact');
  }
};

export const loadEmergencyContacts = async (): Promise<EmergencyContact[]> => {
  try {
    const data = await AsyncStorage.getItem(EMERGENCY_CONTACTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading emergency contacts:', error);
    return [];
  }
};

export const deleteEmergencyContact = async (contactId: string): Promise<void> => {
  try {
    const existingContacts = await loadEmergencyContacts();
    const updatedContacts = existingContacts.filter(contact => contact.id !== contactId);
    await AsyncStorage.setItem(EMERGENCY_CONTACTS_KEY, JSON.stringify(updatedContacts));
  } catch (error) {
    console.error('Error deleting emergency contact:', error);
    throw new Error('Failed to delete emergency contact');
  }
};

// Clear all data
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([VITALS_KEY, EMERGENCY_CONTACTS_KEY]);
  } catch (error) {
    console.error('Error clearing all data:', error);
    throw new Error('Failed to clear all data');
  }
};