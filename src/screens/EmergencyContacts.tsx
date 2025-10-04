import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Linking, Alert } from 'react-native';
import { 
  Card, 
  Title, 
  Paragraph, 
  TextInput,
  Button,
  FAB,
  Portal,
  Modal,
  List,
  Divider,
  Avatar
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { loadEmergencyContacts, saveEmergencyContact, deleteEmergencyContact } from '../services/storage';
import { EmergencyContact } from '../types';
import DisclaimerBanner from '../components/DisclaimerBanner';
import LoadingSpinner from '../components/LoadingSpinner';

const EmergencyContacts: React.FC = () => {
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingContact, setEditingContact] = useState<EmergencyContact | null>(null);
  
  // Form state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const savedContacts = await loadEmergencyContacts();
      setContacts(savedContacts);
    } catch (error) {
      console.error('Failed to load contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCall = (phoneNumber: string, contactName: string) => {
    Alert.alert(
      'Make Call',
      `Call ${contactName} at ${phoneNumber}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call', 
          onPress: () => {
            const url = `tel:${phoneNumber.replace(/[^\d+]/g, '')}`;
            Linking.openURL(url).catch(err => {
              Alert.alert('Error', 'Unable to make phone call');
              console.error('Failed to make call:', err);
            });
          }
        }
      ]
    );
  };

  const handleEmergencyCall = (service: string, number: string) => {
    Alert.alert(
      'Emergency Call',
      `Call ${service}? This will dial ${number}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call Now', 
          style: 'destructive',
          onPress: () => {
            Linking.openURL(`tel:${number}`).catch(err => {
              Alert.alert('Error', 'Unable to make emergency call');
              console.error('Failed to make emergency call:', err);
            });
          }
        }
      ]
    );
  };

  const openAddContactModal = () => {
    setEditingContact(null);
    resetForm();
    setModalVisible(true);
  };

  const openEditContactModal = (contact: EmergencyContact) => {
    setEditingContact(contact);
    setName(contact.name);
    setPhone(contact.phone);
    setRelationship(contact.relationship || '');
    setSpecialty(contact.specialty || '');
    setAddress(contact.address || '');
    setNotes(contact.notes || '');
    setModalVisible(true);
  };

  const resetForm = () => {
    setName('');
    setPhone('');
    setRelationship('');
    setSpecialty('');
    setAddress('');
    setNotes('');
  };

  const handleSaveContact = async () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert('Error', 'Name and phone number are required');
      return;
    }

    try {
      const contactData: Omit<EmergencyContact, 'id'> = {
        name: name.trim(),
        phone: phone.trim(),
        relationship: relationship.trim() || undefined,
        specialty: specialty.trim() || undefined,
        address: address.trim() || undefined,
        notes: notes.trim() || undefined,
      };

      if (editingContact) {
        // Update existing contact
        const updatedContact = { ...contactData, id: editingContact.id };
        await saveEmergencyContact(updatedContact);
        setContacts(prev => prev.map(c => c.id === editingContact.id ? updatedContact : c));
      } else {
        // Add new contact
        const newContact = { ...contactData, id: Date.now().toString() };
        await saveEmergencyContact(newContact);
        setContacts(prev => [...prev, newContact]);
      }

      setModalVisible(false);
      resetForm();
    } catch (error) {
      Alert.alert('Error', 'Failed to save contact');
      console.error('Failed to save contact:', error);
    }
  };

  const handleDeleteContact = (contact: EmergencyContact) => {
    Alert.alert(
      'Delete Contact',
      `Are you sure you want to delete ${contact.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteEmergencyContact(contact.id);
              setContacts(prev => prev.filter(c => c.id !== contact.id));
            } catch (error) {
              Alert.alert('Error', 'Failed to delete contact');
              console.error('Failed to delete contact:', error);
            }
          }
        }
      ]
    );
  };

  const getContactIcon = (contact: EmergencyContact) => {
    if (contact.specialty) {
      return 'local-hospital';
    }
    switch (contact.relationship?.toLowerCase()) {
      case 'doctor':
      case 'physician':
        return 'local-hospital';
      case 'family':
      case 'spouse':
      case 'parent':
      case 'child':
        return 'family-restroom';
      case 'friend':
        return 'person';
      default:
        return 'contact-phone';
    }
  };

  const emergencyServices = [
    {
      name: 'Emergency Services',
      number: '911',
      description: 'Police, Fire, Medical Emergency',
      icon: 'emergency',
      color: '#F44336',
    },
    {
      name: 'Poison Control',
      number: '1-800-222-1222',
      description: '24/7 Poison Emergency Hotline',
      icon: 'warning',
      color: '#FF9800',
    },
    {
      name: 'Crisis Hotline',
      number: '988',
      description: 'Suicide & Crisis Lifeline',
      icon: 'support',
      color: '#2196F3',
    },
  ];

  if (loading) {
    return <LoadingSpinner message="Loading emergency contacts..." />;
  }

  return (
    <View style={styles.container}>
      <DisclaimerBanner />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Title style={styles.headerTitle}>Emergency Contacts</Title>
          <Paragraph style={styles.headerSubtitle}>
            Quick access to emergency services and your important contacts
          </Paragraph>
        </View>

        {/* Emergency Services */}
        <Card style={styles.emergencyCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>
              <Icon name="emergency" size={24} color="#F44336" /> Emergency Services
            </Title>
            <Paragraph style={styles.sectionSubtitle}>
              Tap to call emergency services immediately
            </Paragraph>
            
            {emergencyServices.map((service: { name: string; number: string; description: string; icon: string; color: string }, index: number) => (
              <View key={index}>
                <List.Item
                  title={service.name}
                  description={`${service.number} • ${service.description}`}
                  left={(props) => (
                    <Avatar.Icon 
                      {...props} 
                      icon={service.icon} 
                      style={[styles.serviceIcon, { backgroundColor: service.color }]}
                      size={48}
                    />
                  )}
                  right={(props) => (
                    <Button
                      {...props}
                      mode="contained"
                      onPress={() => handleEmergencyCall(service.name, service.number)}
                      style={[styles.callButton, { backgroundColor: service.color }]}
                      labelStyle={styles.callButtonText}
                    >
                      CALL
                    </Button>
                  )}
                  style={styles.emergencyItem}
                  titleStyle={styles.emergencyTitle}
                  descriptionStyle={styles.emergencyDescription}
                />
                {index < emergencyServices.length - 1 && <Divider />}
              </View>
            ))}
          </Card.Content>
        </Card>

        {/* Personal Contacts */}
        <Card style={styles.contactsCard}>
          <Card.Content>
            <View style={styles.contactsHeader}>
              <Title style={styles.sectionTitle}>
                <Icon name="contacts" size={24} color="#6200ee" /> Personal Contacts
              </Title>
              <Button mode="text" onPress={openAddContactModal}>
                Add Contact
              </Button>
            </View>
            
            {contacts.length === 0 ? (
              <View style={styles.noContactsContainer}>
                <Icon name="contact-phone" size={64} color="#ccc" />
                <Title style={styles.noContactsTitle}>No Contacts Added</Title>
                <Paragraph style={styles.noContactsText}>
                  Add your doctor, family members, or other important contacts 
                  for quick access during emergencies.
                </Paragraph>
                <Button mode="contained" onPress={openAddContactModal} style={styles.addFirstContactButton}>
                  Add Your First Contact
                </Button>
              </View>
            ) : (
              contacts.map((contact: EmergencyContact, index: number) => (
                <View key={contact.id}>
                  <List.Item
                    title={contact.name}
                    description={
                      `${contact.phone}${contact.relationship ? ` • ${contact.relationship}` : ''}${contact.specialty ? ` • ${contact.specialty}` : ''}`
                    }
                    left={(props) => (
                      <Avatar.Icon 
                        {...props} 
                        icon={getContactIcon(contact)}
                        style={styles.contactIcon}
                        size={48}
                      />
                    )}
                    right={(props) => (
                      <View {...props} style={styles.contactActions}>
                        <Button
                          mode="contained"
                          onPress={() => handleCall(contact.phone, contact.name)}
                          style={styles.callButton}
                          labelStyle={styles.callButtonText}
                        >
                          CALL
                        </Button>
                        <Button
                          mode="text"
                          onPress={() => openEditContactModal(contact)}
                          style={styles.editButton}
                        >
                          Edit
                        </Button>
                      </View>
                    )}
                    style={styles.contactItem}
                    titleStyle={styles.contactTitle}
                    descriptionStyle={styles.contactDescription}
                    onPress={() => openEditContactModal(contact)}
                  />
                  {index < contacts.length - 1 && <Divider />}
                </View>
              ))
            )}
          </Card.Content>
        </Card>

        {/* Safety Tips */}
        <Card style={styles.tipsCard}>
          <Card.Content>
            <Title style={styles.sectionTitle}>
              <Icon name="lightbulb" size={24} color="#FF9800" /> Emergency Tips
            </Title>
            
            <List.Item
              title="Stay Calm"
              description="Take deep breaths and speak clearly when calling for help"
              left={(props) => <List.Icon {...props} icon="self-improvement" />}
            />
            <List.Item
              title="Know Your Location"
              description="Be ready to provide your exact address or location"
              left={(props) => <List.Icon {...props} icon="location-on" />}
            />
            <List.Item
              title="Have Medical Info Ready"
              description="Keep a list of medications, allergies, and medical conditions"
              left={(props) => <List.Icon {...props} icon="medical-information" />}
            />
            <List.Item
              title="Update Contacts Regularly"
              description="Keep your emergency contacts current and accessible"
              left={(props) => <List.Icon {...props} icon="update" />}
            />
          </Card.Content>
        </Card>
      </ScrollView>

      <FAB
        icon="add"
        style={styles.fab}
        onPress={openAddContactModal}
      />

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={styles.modal}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            <Title style={styles.modalTitle}>
              {editingContact ? 'Edit Contact' : 'Add Emergency Contact'}
            </Title>

            <TextInput
              label="Name *"
              value={name}
              onChangeText={setName}
              style={styles.input}
            />

            <TextInput
              label="Phone Number *"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              style={styles.input}
            />

            <TextInput
              label="Relationship"
              value={relationship}
              onChangeText={setRelationship}
              placeholder="e.g., Doctor, Family, Friend"
              style={styles.input}
            />

            <TextInput
              label="Medical Specialty"
              value={specialty}
              onChangeText={setSpecialty}
              placeholder="e.g., Cardiologist, General Practice"
              style={styles.input}
            />

            <TextInput
              label="Address"
              value={address}
              onChangeText={setAddress}
              multiline
              numberOfLines={2}
              style={styles.input}
            />

            <TextInput
              label="Notes"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
              placeholder="Additional information..."
              style={styles.input}
            />

            <View style={styles.modalActions}>
              <Button mode="text" onPress={() => setModalVisible(false)}>
                Cancel
              </Button>
              {editingContact && (
                <Button 
                  mode="text" 
                  onPress={() => handleDeleteContact(editingContact)}
                  textColor="#F44336"
                >
                  Delete
                </Button>
              )}
              <Button mode="contained" onPress={handleSaveContact}>
                {editingContact ? 'Update' : 'Add'} Contact
              </Button>
            </View>
          </ScrollView>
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
  content: {
    flex: 1,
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
  emergencyCard: {
    margin: 16,
    marginBottom: 8,
    backgroundColor: '#FFEBEE',
  },
  contactsCard: {
    margin: 16,
    marginVertical: 8,
  },
  tipsCard: {
    margin: 16,
    marginTop: 8,
    backgroundColor: '#FFF8E1',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionSubtitle: {
    color: '#666',
    marginBottom: 16,
  },
  contactsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  emergencyItem: {
    paddingVertical: 12,
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emergencyDescription: {
    fontSize: 14,
    color: '#666',
  },
  serviceIcon: {
    marginRight: 12,
  },
  callButton: {
    minWidth: 80,
  },
  callButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  noContactsContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  noContactsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 16,
    marginBottom: 8,
  },
  noContactsText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  addFirstContactButton: {
    marginTop: 8,
  },
  contactItem: {
    paddingVertical: 12,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  contactDescription: {
    fontSize: 14,
    color: '#666',
  },
  contactIcon: {
    backgroundColor: '#6200ee',
    marginRight: 12,
  },
  contactActions: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  editButton: {
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#6200ee',
  },
  modal: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 8,
    maxHeight: '90%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    padding: 20,
    paddingBottom: 0,
  },
  input: {
    marginBottom: 16,
    marginHorizontal: 20,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    padding: 20,
    paddingTop: 16,
  },
});

export default EmergencyContacts;