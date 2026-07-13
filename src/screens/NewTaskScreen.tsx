import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, StatusBar } from 'react-native';
import { TextInput, Button, Chip } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainTabParamList } from '../../App';
import { useAppContext } from '../context/AppContext';
import { Priority } from '../types';
import DateTimePicker from '@react-native-community/datetimepicker';
import { scaleWidth, scaleHeight, scaleFont, SCREEN_WIDTH } from '../utils/responsive';

type NewTaskScreenNavigationProp = NativeStackNavigationProp<MainTabParamList, 'NewTask'>;

const colors = ['#EF4444', '#F59E0B', '#0F52BA', '#10B981', '#8B5CF6', '#EC4899'];

export const NewTaskScreen: React.FC = () => {
  const navigation = useNavigation<NewTaskScreenNavigationProp>();
  const { addTask } = useAppContext();
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState('18:00');
  const [priority, setPriority] = useState<Priority>('Media');
  const [estimatedTime, setEstimatedTime] = useState('2h');
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleSave = () => {
    if (!name || !subject) {
      return;
    }

    addTask({
      name,
      subject,
      description,
      date,
      time,
      priority,
      estimatedTime,
      color: selectedColor,
      status: 'Pendiente',
    });

    navigation.goBack();
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0F52BA" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={scaleFont(24)} color="#FFFFFF" />
        </TouchableOpacity>
        <Text style={styles.title}>Nueva Tarea</Text>
        <View style={{ width: scaleWidth(44) }} />
      </View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Form */}
        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Nombre de la tarea</Text>
            <TextInput
              placeholder="Ej: Tarea de matemáticas"
              value={name}
              onChangeText={setName}
              mode="outlined"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              theme={{ 
                colors: { 
                  primary: '#0F52BA',
                  onSurfaceVariant: '#64748B',
                  outline: '#E2E8F0',
                } 
              }}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Materia</Text>
            <TextInput
              placeholder="Ej: Matemáticas"
              value={subject}
              onChangeText={setSubject}
              mode="outlined"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              theme={{ 
                colors: { 
                  primary: '#0F52BA',
                  onSurfaceVariant: '#64748B',
                  outline: '#E2E8F0',
                } 
              }}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Descripción</Text>
            <TextInput
              placeholder="Describe tu tarea..."
              value={description}
              onChangeText={setDescription}
              mode="outlined"
              multiline
              numberOfLines={4}
              style={styles.input}
              outlineStyle={styles.inputOutline}
              theme={{ 
                colors: { 
                  primary: '#0F52BA',
                  onSurfaceVariant: '#64748B',
                  outline: '#E2E8F0',
                } 
              }}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Fecha</Text>
            <TouchableOpacity 
              style={styles.dateButton} 
              onPress={() => setShowDatePicker(true)}
              activeOpacity={0.7}
            >
              <Ionicons name="calendar-outline" size={scaleFont(22)} color="#0F52BA" />
              <Text style={styles.dateButtonText}>{formatDate(date)}</Text>
              <Ionicons name="chevron-forward" size={scaleFont(20)} color="#CBD5E1" />
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Hora</Text>
            <TextInput
              placeholder="18:00"
              value={time}
              onChangeText={setTime}
              mode="outlined"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              left={<TextInput.Icon icon="time-outline" color="#64748B" />}
              theme={{ 
                colors: { 
                  primary: '#0F52BA',
                  onSurfaceVariant: '#64748B',
                  outline: '#E2E8F0',
                } 
              }}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Prioridad</Text>
            <View style={styles.priorityContainer}>
              {(['Alta', 'Media', 'Baja'] as Priority[]).map((p) => (
                <Chip
                  key={p}
                  selected={priority === p}
                  onPress={() => setPriority(p)}
                  style={[
                    styles.priorityChip,
                    { 
                      backgroundColor: priority === p ? '#0F52BA' : '#F8FAFC',
                      borderColor: priority === p ? '#0F52BA' : '#E2E8F0',
                      borderWidth: 1.5,
                    }
                  ]}
                  textStyle={[
                    styles.priorityChipText,
                    { color: priority === p ? '#FFFFFF' : '#64748B' }
                  ]}
                >
                  {p}
                </Chip>
              ))}
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Tiempo estimado</Text>
            <TextInput
              placeholder="2h"
              value={estimatedTime}
              onChangeText={setEstimatedTime}
              mode="outlined"
              style={styles.input}
              outlineStyle={styles.inputOutline}
              left={<TextInput.Icon icon="timer-outline" color="#64748B" />}
              theme={{ 
                colors: { 
                  primary: '#0F52BA',
                  onSurfaceVariant: '#64748B',
                  outline: '#E2E8F0',
                } 
              }}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Color</Text>
            <View style={styles.colorsContainer}>
              {colors.map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    styles.colorCircle,
                    { backgroundColor: color },
                    selectedColor === color && styles.selectedColor,
                  ]}
                  onPress={() => setSelectedColor(color)}
                  activeOpacity={0.7}
                >
                  {selectedColor === color && (
                    <Ionicons name="checkmark" size={scaleFont(20)} color="#FFFFFF" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <Button
            mode="contained"
            onPress={handleSave}
            style={styles.saveButton}
            contentStyle={styles.saveButtonContent}
            buttonColor="#0F52BA"
            labelStyle={styles.saveButtonLabel}
          >
            Guardar Tarea
          </Button>
        </View>
      </ScrollView>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) {
              setDate(selectedDate);
            }
          }}
        />
      )}
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(20),
    paddingTop: scaleHeight(60),
    paddingBottom: scaleHeight(24),
    backgroundColor: '#0F52BA',
  },
  backButton: {
    width: scaleWidth(44),
    height: scaleWidth(44),
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: scaleFont(22),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: scaleHeight(40),
  },
  form: {
    paddingHorizontal: scaleWidth(20),
    paddingTop: scaleHeight(24),
  },
  inputContainer: {
    marginBottom: scaleHeight(20),
  },
  inputLabel: {
    fontSize: scaleFont(14),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: scaleHeight(8),
    marginLeft: scaleWidth(4),
  },
  input: {
    backgroundColor: '#FFFFFF',
    fontSize: scaleFont(16),
  },
  inputOutline: {
    borderRadius: scaleWidth(16),
    borderWidth: 1.5,
  },
  dateButton: {
    backgroundColor: '#FFFFFF',
    padding: scaleWidth(16),
    borderRadius: scaleWidth(16),
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateButtonText: {
    flex: 1,
    fontSize: scaleFont(16),
    color: '#0F172A',
    marginLeft: scaleWidth(12),
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: scaleWidth(12),
  },
  priorityChip: {
    flex: 1,
    paddingVertical: scaleHeight(4),
  },
  priorityChipText: {
    fontSize: scaleFont(14),
    fontWeight: '700',
  },
  colorsContainer: {
    flexDirection: 'row',
    gap: scaleWidth(16),
  },
  colorCircle: {
    width: scaleWidth(48),
    height: scaleWidth(48),
    borderRadius: scaleWidth(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedColor: {
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(2) },
    shadowOpacity: 0.2,
    shadowRadius: scaleWidth(8),
    elevation: 4,
  },
  saveButton: {
    marginTop: scaleHeight(8),
    borderRadius: scaleWidth(16),
    elevation: 4,
    shadowColor: '#0F52BA',
    shadowOffset: { width: 0, height: scaleHeight(4) },
    shadowOpacity: 0.3,
    shadowRadius: scaleWidth(12),
  },
  saveButtonContent: {
    paddingVertical: scaleHeight(8),
  },
  saveButtonLabel: {
    fontSize: scaleFont(16),
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
