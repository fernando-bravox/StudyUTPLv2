import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Card } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';
import { useResponsive } from '../utils/responsive';

export const CalendarScreen: React.FC = () => {
  const { tasks, events } = useAppContext();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { scaleWidth, scaleHeight, scaleFont } = useResponsive();

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const firstDayOfMonth = monthStart.getDay();
  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  const getEventsForDate = (date: Date) => {
    const tasksOnDate = tasks.filter(task => isSameDay(task.date, date));
    const eventsOnDate = events.filter(event => isSameDay(event.date, date));
    return [
      ...tasksOnDate.map(t => ({ 
        ...t, 
        type: 'Tarea' as const,
        title: t.name,
      })), 
      ...eventsOnDate
    ];
  };

  const selectedEvents = getEventsForDate(selectedDate);

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'Tarea':
        return '#9B7ED9';
      case 'Examen':
        return '#F5C8D5';
      case 'Presentación':
        return '#A8E6CF';
      case 'Recordatorio':
        return '#FFF1C1';
      default:
        return '#9B7ED9';
    }
  };

  return (
    <View style={{
      flex: 1,
      backgroundColor: 'transparent',
      width: '100%',
      maxWidth: scaleWidth(1000),
      alignSelf: 'center',
    }}>
      <ScrollView 
        style={{
          flex: 1,
          width: '100%',
        }}
        showsVerticalScrollIndicator={true}
        contentContainerStyle={{
          paddingBottom: scaleHeight(20),
        }}
      >
        {/* Calendar Card */}
        <View style={{
          width: '100%',
          backgroundColor: '#FFFFFF',
          borderRadius: scaleWidth(24),
          padding: scaleWidth(20),
          shadowColor: '#9B7ED9',
          shadowOffset: { width: 0, height: scaleHeight(4) },
          shadowOpacity: 0.08,
          shadowRadius: scaleWidth(16),
          elevation: 4,
          marginBottom: scaleHeight(28),
        }}>
          {/* Month Navigation */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: scaleHeight(20),
          }}>
            <TouchableOpacity 
              style={{
                width: scaleWidth(44),
                height: scaleWidth(44),
                borderRadius: scaleWidth(12),
                backgroundColor: '#F5F0FA',
                justifyContent: 'center',
                alignItems: 'center',
              }}
              onPress={() => setCurrentMonth(subMonths(currentMonth, 1))}
            >
              <Ionicons name="chevron-back" size={scaleFont(24)} color="#9B7ED9" />
            </TouchableOpacity>
            <Text style={{
              fontSize: scaleFont(20),
              fontWeight: '700',
              color: '#4A4A68',
              textTransform: 'capitalize',
            }}>
              {format(currentMonth, 'MMMM yyyy', { locale: es })}
            </Text>
            <TouchableOpacity 
              style={{
                width: scaleWidth(44),
                height: scaleWidth(44),
                borderRadius: scaleWidth(12),
                backgroundColor: '#F5F0FA',
                justifyContent: 'center',
                alignItems: 'center',
              }}
              onPress={() => setCurrentMonth(addMonths(currentMonth, 1))}
            >
              <Ionicons name="chevron-forward" size={scaleFont(24)} color="#9B7ED9" />
            </TouchableOpacity>
          </View>

          {/* Week Days */}
          <View style={{
            flexDirection: 'row',
            marginBottom: scaleHeight(12),
          }}>
            {weekDays.map(day => (
              <Text key={day} style={{
                flex: 1,
                textAlign: 'center',
                fontSize: scaleFont(13),
                fontWeight: '700',
                color: '#8E8EA9',
              }}>{day}</Text>
            ))}
          </View>

          {/* Days Grid */}
          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
          }}>
            {Array.from({ length: firstDayOfMonth }).map((_, index) => (
              <View key={`empty-${index}`} style={{
                width: '14.28%',
                aspectRatio: 1,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: scaleWidth(12),
              }} />
            ))}
            {daysInMonth.map(day => {
              const hasEvents = getEventsForDate(day).length > 0;
              const isSelected = isSameDay(day, selectedDate);
              const isToday = isSameDay(day, new Date());
              
              return (
                <TouchableOpacity
                  key={day.toISOString()}
                  style={[
                    {
                      width: '14.28%',
                      aspectRatio: 1,
                      justifyContent: 'center',
                      alignItems: 'center',
                      borderRadius: scaleWidth(12),
                    },
                    isSelected && { backgroundColor: '#9B7ED9' },
                    isToday && !isSelected && { backgroundColor: '#E6D7F5' },
                  ]}
                  onPress={() => setSelectedDate(day)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    {
                      fontSize: scaleFont(16),
                      color: '#4A4A68',
                      fontWeight: '500',
                    },
                    isSelected && {
                      color: '#FFFFFF',
                      fontWeight: '700',
                    },
                    isToday && !isSelected && {
                      color: '#9B7ED9',
                      fontWeight: '700',
                    },
                  ]}>
                    {format(day, 'd')}
                  </Text>
                  {hasEvents && (
                    <View style={[
                      {
                        width: scaleWidth(6),
                        height: scaleWidth(6),
                        borderRadius: scaleWidth(3),
                        marginTop: scaleHeight(4),
                      },
                      isSelected && {
                        backgroundColor: '#FFFFFF',
                      },
                      { backgroundColor: isSelected ? '#FFFFFF' : '#9B7ED9' }
                    ]} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Events Section */}
        <View style={{
          width: '100%',
        }}>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: scaleHeight(16),
          }}>
            <Text style={{
              fontSize: scaleFont(20),
              fontWeight: '800',
              color: '#4A4A68',
              textTransform: 'capitalize',
            }}>
              {format(selectedDate, "EEEE, d 'de' MMMM", { locale: es })}
            </Text>
            <Text style={{
              fontSize: scaleFont(14),
              color: '#8E8EA9',
              fontWeight: '600',
            }}>
              {selectedEvents.length} {selectedEvents.length === 1 ? 'evento' : 'eventos'}
            </Text>
          </View>

          {selectedEvents.length === 0 ? (
            <View style={{
              alignItems: 'center',
              paddingVertical: scaleHeight(48),
            }}>
              <View style={{
                width: scaleWidth(100),
                height: scaleWidth(100),
                backgroundColor: '#F5F0FA',
                borderRadius: scaleWidth(24),
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: scaleHeight(16),
              }}>
                <Ionicons name="calendar-outline" size={scaleFont(64)} color="#C4B8D8" />
              </View>
              <Text style={{
                fontSize: scaleFont(18),
                fontWeight: '700',
                color: '#4A4A68',
                marginBottom: scaleHeight(4),
              }}>No hay actividades</Text>
              <Text style={{
                fontSize: scaleFont(14),
                color: '#8E8EA9',
              }}>Agrega una tarea para este día</Text>
            </View>
          ) : (
            <View style={{
              gap: scaleHeight(12),
            }}>
              {selectedEvents.map((event, index) => (
                <Card key={index} style={{
                  borderRadius: scaleWidth(20),
                  backgroundColor: '#FFFFFF',
                  shadowColor: '#9B7ED9',
                  shadowOffset: { width: 0, height: scaleHeight(2) },
                  shadowOpacity: 0.06,
                  shadowRadius: scaleWidth(8),
                  elevation: 2,
                }}>
                  <Card.Content style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: scaleHeight(4),
                  }}>
                    <View style={[
                      {
                        width: scaleWidth(6),
                        height: scaleHeight(60),
                        borderRadius: scaleWidth(3),
                        marginRight: scaleWidth(16),
                      },
                      { backgroundColor: getEventTypeColor(event.type) }
                    ]} />
                    <View style={{
                      flex: 1,
                    }}>
                      <Text style={{
                        fontSize: scaleFont(12),
                        fontWeight: '700',
                        color: '#9B7ED9',
                        marginBottom: scaleHeight(2),
                      }}>{event.type}</Text>
                      <Text style={{
                    fontSize: scaleFont(18),
                    fontWeight: '700',
                    color: '#4A4A68',
                    marginBottom: scaleHeight(4),
                  }}>{event.title}</Text>
                      <Text style={{
                        fontSize: scaleFont(14),
                        color: '#8E8EA9',
                        marginBottom: scaleHeight(6),
                      }}>{event.subject}</Text>
                      <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: scaleWidth(6),
                      }}>
                        <Ionicons name="time-outline" size={scaleFont(14)} color="#8E8EA9" />
                        <Text style={{
                          fontSize: scaleFont(13),
                          color: '#8E8EA9',
                          fontWeight: '500',
                        }}>{event.time}</Text>
                      </View>
                    </View>
                  </Card.Content>
                </Card>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};
