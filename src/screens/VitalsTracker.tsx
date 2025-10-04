import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { 
  Card, 
  Title, 
  Paragraph, 
  TextInput,
  Button,
  Chip,
  FAB,
  Portal,
  Modal,
  Divider,
  List
} from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store/store';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { LineChart } from 'react-native-chart-kit';
import { addReading, removeReading, loadVitals, saveVital } from '../store/slices/vitalsSlice';
import { VitalReading, VitalsState } from '../types';
import DisclaimerBanner from '../components/DisclaimerBanner';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

const { width: screenWidth } = Dimensions.get('window');

const VitalsTracker: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { readings, loading, error } = useSelector(
    (state: RootState) => state.vitals as VitalsState
  );
  
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedVitalType, setSelectedVitalType] = useState<VitalReading['type']>('weight');
  const [vitalValue, setVitalValue] = useState('');
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | '3months'>('month');

  useEffect(() => {
    dispatch(loadVitals());
  }, [dispatch]);

  const vitalTypes = [
    { type: 'weight' as const, label: 'Weight', unit: 'kg', icon: 'monitor-weight', color: '#4CAF50' },
    { type: 'blood_pressure' as const, label: 'Blood Pressure', unit: 'mmHg', icon: 'favorite', color: '#F44336' },
    { type: 'glucose' as const, label: 'Glucose', unit: 'mg/dL', icon: 'opacity', color: '#FF9800' },
    { type: 'heart_rate' as const, label: 'Heart Rate', unit: 'bpm', icon: 'favorite', color: '#E91E63' },
  ];

  const getVitalTypeInfo = (type: VitalReading['type']) => {
    return vitalTypes.find(v => v.type === type) || vitalTypes[0];
  };

  const handleAddVital = async () => {
    if (!vitalValue.trim() && selectedVitalType !== 'blood_pressure') return;
    if (selectedVitalType === 'blood_pressure' && (!systolic.trim() || !diastolic.trim())) return;

    let value: number;
    let displayValue: string;

    if (selectedVitalType === 'blood_pressure') {
      value = parseFloat(systolic);
      displayValue = `${systolic}/${diastolic}`;
    } else {
      value = parseFloat(vitalValue);
      displayValue = vitalValue;
    }

    if (isNaN(value)) return;

    const newReading: Omit<VitalReading, 'id'> = {
      type: selectedVitalType,
      value,
      displayValue,
      timestamp: new Date().toISOString(),
      notes: notes.trim() || undefined,
    };

    try {
      await dispatch(saveVital(newReading)).unwrap();
      dispatch(addReading({ ...newReading, id: Date.now().toString() }));
      
      // Reset form
      setVitalValue('');
      setSystolic('');
      setDiastolic('');
      setNotes('');
      setModalVisible(false);
    } catch (error) {
      console.error('Failed to save vital:', error);
    }
  };

  const handleDeleteReading = async (id: string) => {
    dispatch(removeReading(id));
  };

  const getFilteredReadings = (type: VitalReading['type']) => {
    const now = new Date();
    const cutoffDate = new Date();
    
    switch (selectedPeriod) {
      case 'week':
        cutoffDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        cutoffDate.setMonth(now.getMonth() - 1);
        break;
      case '3months':
        cutoffDate.setMonth(now.getMonth() - 3);
        break;
    }

    return readings
      .filter(reading => reading.type === type && new Date(reading.timestamp) >= cutoffDate)
      .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  };

  const getChartData = (type: VitalReading['type']) => {
    const filteredReadings = getFilteredReadings(type);
    
    if (filteredReadings.length === 0) {
      return {
        labels: ['No Data'],
        datasets: [{ 
          data: [0],
          color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`,
          strokeWidth: 2
        }]
      };
    }

    const labels = filteredReadings.map((reading: VitalReading) => {
      const date = new Date(reading.timestamp);
      return `${date.getMonth() + 1}/${date.getDate()}`;
    });

    const data = filteredReadings.map((reading: VitalReading) => reading.value);

    return {
      labels: labels.slice(-10), // Show last 10 data points
      datasets: [{ 
        data: data.slice(-10),
        color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`,
        strokeWidth: 2
      }]
    };
  };

  const getLatestReading = (type: VitalReading['type']) => {
    const typeReadings = readings.filter(reading => reading.type === type);
    return typeReadings.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())[0];
  };

  const getVitalStatus = (type: VitalReading['type'], value: number) => {
    switch (type) {
      case 'blood_pressure':
        if (value < 90) return { status: 'Low', color: '#2196F3' };
        if (value < 120) return { status: 'Normal', color: '#4CAF50' };
        if (value < 140) return { status: 'Elevated', color: '#FF9800' };
        return { status: 'High', color: '#F44336' };
      
      case 'heart_rate':
        if (value < 60) return { status: 'Low', color: '#2196F3' };
        if (value <= 100) return { status: 'Normal', color: '#4CAF50' };
        return { status: 'High', color: '#F44336' };
      
      case 'glucose':
        if (value < 70) return { status: 'Low', color: '#2196F3' };
        if (value <= 140) return { status: 'Normal', color: '#4CAF50' };
        if (value <= 200) return { status: 'Elevated', color: '#FF9800' };
        return { status: 'High', color: '#F44336' };
      
      default:
        return { status: 'Recorded', color: '#4CAF50' };
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading your vitals..." />;
  }

  return (
    <View style={styles.container}>
      <DisclaimerBanner />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Title style={styles.headerTitle}>Vitals Tracker</Title>
          <View style={styles.periodSelector}>
            {(['week', 'month', '3months'] as const).map((period: 'week' | 'month' | '3months') => (
              <Chip
                key={period}
                selected={selectedPeriod === period}
                onPress={() => setSelectedPeriod(period)}
                style={styles.periodChip}
              >
                {period === '3months' ? '3 Months' : period.charAt(0).toUpperCase() + period.slice(1)}
              </Chip>
            ))}
          </View>
        </View>

        {error && (
          <ErrorMessage 
            message={error} 
            onRetry={() => dispatch(loadVitals())} 
          />
        )}

        {vitalTypes.map((vitalType: { type: VitalReading['type']; label: string; unit: string; icon: string; color: string }) => {
          const latestReading = getLatestReading(vitalType.type);
          const chartData = getChartData(vitalType.type);
          const hasData = getFilteredReadings(vitalType.type).length > 0;

          return (
            <Card key={vitalType.type} style={styles.vitalCard}>
              <Card.Content>
                <View style={styles.vitalHeader}>
                  <View style={styles.vitalTitleContainer}>
                    <Icon name={vitalType.icon} size={24} color={vitalType.color} />
                    <Title style={[styles.vitalTitle, { color: vitalType.color }]}>
                      {vitalType.label}
                    </Title>
                  </View>
                  
                  {latestReading && (
                    <View style={styles.latestReading}>
                      <Paragraph style={styles.latestValue}>
                        {latestReading.displayValue} {vitalType.unit}
                      </Paragraph>
                      <Chip 
                        style={[
                          styles.statusChip, 
                          { backgroundColor: getVitalStatus(vitalType.type, latestReading.value).color }
                        ]}
                        textStyle={styles.statusChipText}
                      >
                        {getVitalStatus(vitalType.type, latestReading.value).status}
                      </Chip>
                    </View>
                  )}
                </View>

                {hasData ? (
                  <View style={styles.chartContainer}>
                    <LineChart
                      data={chartData}
                      width={screenWidth - 64}
                      height={200}
                      chartConfig={{
                        backgroundColor: vitalType.color,
                        backgroundGradientFrom: vitalType.color,
                        backgroundGradientTo: vitalType.color,
                        decimalPlaces: vitalType.type === 'weight' ? 1 : 0,
                        color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                        labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                        style: {
                          borderRadius: 16
                        },
                        propsForDots: {
                          r: "4",
                          strokeWidth: "2",
                          stroke: "#fff"
                        }
                      }}
                      bezier
                      style={styles.chart}
                    />
                  </View>
                ) : (
                  <View style={styles.noDataContainer}>
                    <Icon name="show-chart" size={48} color="#ccc" />
                    <Paragraph style={styles.noDataText}>
                      No {vitalType.label.toLowerCase()} data for selected period
                    </Paragraph>
                  </View>
                )}

                <Divider style={styles.divider} />

                <View style={styles.recentReadings}>
                  <Paragraph style={styles.recentTitle}>Recent Readings</Paragraph>
                  {getFilteredReadings(vitalType.type).slice(-3).reverse().map((reading: VitalReading) => (
                    <List.Item
                      key={reading.id}
                      title={`${reading.displayValue} ${vitalType.unit}`}
                      description={`${new Date(reading.timestamp).toLocaleDateString()} at ${new Date(reading.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                      right={(props) => (
                        <Button
                          {...props}
                          mode="text"
                          onPress={() => handleDeleteReading(reading.id)}
                          textColor="#F44336"
                        >
                          Delete
                        </Button>
                      )}
                      style={styles.readingItem}
                    />
                  ))}
                  
                  {getFilteredReadings(vitalType.type).length === 0 && (
                    <Paragraph style={styles.noReadingsText}>
                      No readings recorded yet
                    </Paragraph>
                  )}
                </View>
              </Card.Content>
            </Card>
          );
        })}
      </ScrollView>

      <FAB
        icon="add"
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      />

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => setModalVisible(false)}
          contentContainerStyle={styles.modal}
        >
          <Title style={styles.modalTitle}>Add Vital Reading</Title>
          
          <View style={styles.vitalTypeSelector}>
            {vitalTypes.map((type: { type: VitalReading['type']; label: string; unit: string; icon: string; color: string }) => (
              <Chip
                key={type.type}
                selected={selectedVitalType === type.type}
                onPress={() => setSelectedVitalType(type.type)}
                style={styles.typeChip}
                icon={type.icon}
              >
                {type.label}
              </Chip>
            ))}
          </View>

          {selectedVitalType === 'blood_pressure' ? (
            <View style={styles.bloodPressureInputs}>
              <TextInput
                label="Systolic (mmHg)"
                value={systolic}
                onChangeText={setSystolic}
                keyboardType="numeric"
                style={[styles.input, styles.bpInput]}
              />
              <TextInput
                label="Diastolic (mmHg)"
                value={diastolic}
                onChangeText={setDiastolic}
                keyboardType="numeric"
                style={[styles.input, styles.bpInput]}
              />
            </View>
          ) : (
            <TextInput
              label={`${getVitalTypeInfo(selectedVitalType).label} (${getVitalTypeInfo(selectedVitalType).unit})`}
              value={vitalValue}
              onChangeText={setVitalValue}
              keyboardType="numeric"
              style={styles.input}
            />
          )}

          <TextInput
            label="Notes (optional)"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={3}
            style={styles.input}
          />

          <View style={styles.modalActions}>
            <Button mode="text" onPress={() => setModalVisible(false)}>
              Cancel
            </Button>
            <Button mode="contained" onPress={handleAddVital}>
              Add Reading
            </Button>
          </View>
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
    marginBottom: 16,
  },
  periodSelector: {
    flexDirection: 'row',
    gap: 8,
  },
  periodChip: {
    marginRight: 8,
  },
  vitalCard: {
    margin: 16,
    marginBottom: 8,
  },
  vitalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  vitalTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  vitalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  latestReading: {
    alignItems: 'flex-end',
  },
  latestValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statusChip: {
    height: 24,
  },
  statusChipText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  chartContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  noDataContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  noDataText: {
    color: '#666',
    marginTop: 8,
    textAlign: 'center',
  },
  divider: {
    marginVertical: 16,
  },
  recentReadings: {
    marginTop: 8,
  },
  recentTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  readingItem: {
    paddingHorizontal: 0,
  },
  noReadingsText: {
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 16,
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
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  vitalTypeSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  typeChip: {
    marginBottom: 8,
  },
  bloodPressureInputs: {
    flexDirection: 'row',
    gap: 12,
  },
  bpInput: {
    flex: 1,
  },
  input: {
    marginBottom: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginTop: 16,
  },
});

export default VitalsTracker;