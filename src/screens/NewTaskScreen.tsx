import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { TextInput, Button, Chip } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useAppContext } from '../context/AppContext';
import { Priority } from '../types';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useResponsive } from '../utils/responsive';

type NewTaskScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'NewTask'>;

const colors = ['#9B7ED9', '#F5C8D5', '#A8E6CF', '#FFF1C1', '#CBB2E6', '#E6D7F5'];

export const NewTaskScreen: React.FC = () => {
  const navigation = useNavigation<NewTaskScreenNavigationProp>();
  const { addTask } = useAppContext();
  const { scaleWidth, scaleHeight, scaleFont } = useResponsive();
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
    <View style={{
      flex: 1,
      backgroundColor: '#F5F0FA',
    }}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F0FA" />
      
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: scaleWidth(24),
        paddingTop: scaleHeight(60),
        paddingBottom: scaleHeight(24),
        backgroundColor: '#FFFFFF',
      }}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{
          width: scaleWidth(44),
          height: scaleWidth(44),
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          <Ionicons name="arrow-back" size={scaleFont(24)} color="#4A4A68" />
        </TouchableOpacity>
        <Text style={{
          fontSize: scaleFont(22),
          fontWeight: '800',
          color: '#4A4A68',
        }}>Nueva Tarea</Text>
        <View style={{ width: scaleWidth(44) }} />
      </View>

      <ScrollView 
        style={{
          flex: 1,
        }} 
        showsVerticalScrollIndicator={true}
        contentContainerStyle={{
          paddingBottom: scaleHeight(40),
        }}
      >
        {/* Form */}
        <View style={{
          paddingHorizontal: scaleWidth(24),
          paddingTop: scaleHeight(24),
        }}>
          <View style={{
            marginBottom: scaleHeight(20),
          }}>
            <Text style={{
              fontSize: scaleFont(14),
              fontWeight: '700',
              color: '#4A4A68',
              marginBottom: scaleHeight(8),
              marginLeft: scaleWidth(4),
            }}>Nombre de la tarea</Text>
            <TextInput
              placeholder="Ej: Tarea de matemáticas"
              value={name}
              onChangeText={setName}
              mode="outlined"
              style={{
                backgroundColor: '#FFFFFF',
                fontSize: scaleFont(16),
              }}
              outlineStyle={{
                borderRadius: scaleWidth(16),
                borderWidth: 1.5,
              }}
              theme={{ 
                colors: { 
                  primary: '#9B7ED9',
                  onSurfaceVariant: '#8E8EA9',
                  outline: '#E6D7F5',
                } 
              }}
            />
          </View>

          <View style={{
            marginBottom: scaleHeight(20),
          }}>
            <Text style={{
              fontSize: scaleFont(14),
              fontWeight: '700',
              color: '#4A4A68',
              marginBottom: scaleHeight(8),
              marginLeft: scaleWidth(4),
            }}>Materia</Text>
            <TextInput
              placeholder="Ej: Matemáticas"
              value={subject}
              onChangeText={setSubject}
              mode="outlined"
              style={{
                backgroundColor: '#FFFFFF',
                fontSize: scaleFont(16),
              }}
              outlineStyle={{
                borderRadius: scaleWidth(16),
                borderWidth: 1.5,
              }}
              theme={{ 
                colors: { 
                  primary: '#9B7ED9',
                  onSurfaceVariant: '#8E8EA9',
                  outline: '#E6D7F5',
                } 
              }}
            />
          </View>

          <View style={{
            marginBottom: scaleHeight(20),
          }}>
            <Text style={{
              fontSize: scaleFont(14),
              fontWeight: '700',
              color: '#4A4A68',
              marginBottom: scaleHeight(8),
              marginLeft: scaleWidth(4),
            }}>Descripción</Text>
            <TextInput
              placeholder="Describe tu tarea..."
              value={description}
              onChangeText={setDescription}
              mode="outlined"
              multiline
              numberOfLines={4}
              style={{
                backgroundColor: '#FFFFFF',
                fontSize: scaleFont(16),
              }}
              outlineStyle={{
                borderRadius: scaleWidth(16),
                borderWidth: 1.5,
              }}
              theme={{ 
                colors: { 
                  primary: '#9B7ED9',
                  onSurfaceVariant: '#8E8EA9',
                  outline: '#E6D7F5',
                } 
              }}
            />
          </View>

          <View style={{
            marginBottom: scaleHeight(20),
          }}>
            <Text style={{
              fontSize: scaleFont(14),
              fontWeight: '700',
              color: '#4A4A68',
              marginBottom: scaleHeight(8),
              marginLeft: scaleWidth(4),
            }}>Fecha</Text>
            <TouchableOpacity 
              style={{
                backgroundColor: '#FFFFFF',
                padding: scaleWidth(16),
                borderRadius: scaleWidth(16),
                borderWidth: 1.5,
                borderColor: '#E6D7F5',
                flexDirection: 'row',
                alignItems: 'center',
              }} 
              onPress={() => setShowDatePicker(true)}
              activeOpacity={0.7}
            >
              <Ionicons name="calendar-outline" size={scaleFont(22)} color="#9B7ED9" />
              <Text style={{
                flex: 1,
                fontSize: scaleFont(16),
                color: '#4A4A68',
                marginLeft: scaleWidth(12),
              }}>{formatDate(date)}</Text>
              <Ionicons name="chevron-forward" size={scaleFont(20)} color="#C4B8D8" />
            </TouchableOpacity>
          </View>

          <View style={{
            marginBottom: scaleHeight(20),
          }}>
            <Text style={{
              fontSize: scaleFont(14),
              fontWeight: '700',
              color: '#4A4A68',
              marginBottom: scaleHeight(8),
              marginLeft: scaleWidth(4),
            }}>Hora</Text>
            <TextInput
              placeholder="18:00"
              value={time}
              onChangeText={setTime}
              mode="outlined"
              style={{
                backgroundColor: '#FFFFFF',
                fontSize: scaleFont(16),
              }}
              outlineStyle={{
                borderRadius: scaleWidth(16),
                borderWidth: 1.5,
              }}
              left={<TextInput.Icon icon="time-outline" color="#8E8EA9" />}
              theme={{ 
                colors: { 
                  primary: '#9B7ED9',
                  onSurfaceVariant: '#8E8EA9',
                  outline: '#E6D7F5',
                } 
              }}
            />
          </View>

          <View style={{
            marginBottom: scaleHeight(20),
          }}>
            <Text style={{
              fontSize: scaleFont(14),
              fontWeight: '700',
              color: '#4A4A68',
              marginBottom: scaleHeight(8),
              marginLeft: scaleWidth(4),
            }}>Prioridad</Text>
            <View style={{
              flexDirection: 'row',
              gap: scaleWidth(12),
            }}>
              {(['Alta', 'Media', 'Baja'] as Priority[]).map((p) => (
                <Chip
                  key={p}
                  selected={priority === p}
                  onPress={() => setPriority(p)}
                  style={[
                    {
                      flex: 1,
                      paddingVertical: scaleHeight(4),
                    },
                    { 
                      backgroundColor: priority === p ? '#9B7ED9' : '#F5F0FA',
                      borderColor: priority === p ? '#9B7ED9' : '#E6D7F5',
                      borderWidth: 1.5,
                    }
                  ]}
                  textStyle={[
                    {
                      fontSize: scaleFont(14),
                      fontWeight: '700',
                    },
                    { color: priority === p ? '#FFFFFF' : '#8E8EA9' }
                  ]}
                >
                  {p}
                </Chip>
              ))}
            </View>
          </View>

          <View style={{
            marginBottom: scaleHeight(20),
          }}>
            <Text style={{
              fontSize: scaleFont(14),
              fontWeight: '700',
              color: '#4A4A68',
              marginBottom: scaleHeight(8),
              marginLeft: scaleWidth(4),
            }}>Tiempo estimado</Text>
            <TextInput
              placeholder="2h"
              value={estimatedTime}
              onChangeText={setEstimatedTime}
              mode="outlined"
              style={{
                backgroundColor: '#FFFFFF',
                fontSize: scaleFont(16),
              }}
              outlineStyle={{
                borderRadius: scaleWidth(16),
                borderWidth: 1.5,
              }}
              left={<TextInput.Icon icon="timer-outline" color="#8E8EA9" />}
              theme={{ 
                colors: { 
                  primary: '#9B7ED9',
                  onSurfaceVariant: '#8E8EA9',
                  outline: '#E6D7F5',
                } 
              }}
            />
          </View>

          <View style={{
            marginBottom: scaleHeight(20),
          }}>
            <Text style={{
              fontSize: scaleFont(14),
              fontWeight: '700',
              color: '#4A4A68',
              marginBottom: scaleHeight(8),
              marginLeft: scaleWidth(4),
            }}>Color</Text>
            <View style={{
              flexDirection: 'row',
              gap: scaleWidth(16),
            }}>
              {colors.map((color) => (
                <TouchableOpacity
                  key={color}
                  style={[
                    {
                      width: scaleWidth(48),
                      height: scaleWidth(48),
                      borderRadius: scaleWidth(24),
                      justifyContent: 'center',
                      alignItems: 'center',
                    },
                    { backgroundColor: color },
                    selectedColor === color && {
                      borderWidth: 3,
                      borderColor: '#FFFFFF',
                      shadowColor: '#9B7ED9',
                      shadowOffset: { width: 0, height: scaleHeight(2) },
                      shadowOpacity: 0.3,
                      shadowRadius: scaleWidth(12),
                      elevation: 4,
                    },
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
            style={{
              marginTop: scaleHeight(8),
              borderRadius: scaleWidth(16),
              elevation: 4,
              shadowColor: '#9B7ED9',
              shadowOffset: { width: 0, height: scaleHeight(4) },
              shadowOpacity: 0.3,
              shadowRadius: scaleWidth(12),
            }}
            contentStyle={{
              paddingVertical: scaleHeight(8),
            }}
            buttonColor="#9B7ED9"
            labelStyle={{
              fontSize: scaleFont(16),
              fontWeight: '700',
              letterSpacing: 0.3,
            }}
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
    </View>
  );
};
