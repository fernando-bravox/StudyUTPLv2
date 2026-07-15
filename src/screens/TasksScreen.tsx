import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Card, SegmentedButtons } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { Priority, Status } from '../types';
import { useResponsive } from '../utils/responsive';

type Filter = 'all' | 'pending' | 'in-progress' | 'completed';

export const TasksScreen: React.FC = () => {
  const { tasks } = useAppContext();
  const [filter, setFilter] = useState<Filter>('all');
  const { scaleWidth, scaleHeight, scaleFont } = useResponsive();

  const filteredTasks = tasks.filter(task => {
    switch (filter) {
      case 'pending':
        return task.status === 'Pendiente';
      case 'in-progress':
        return task.status === 'En progreso';
      case 'completed':
        return task.status === 'Completada';
      default:
        return true;
    }
  });

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'Alta':
        return '#F5C8D5';
      case 'Media':
        return '#FFF1C1';
      case 'Baja':
        return '#A8E6CF';
      default:
        return '#E6D7F5';
    }
  };

  const getStatusIcon = (status: Status) => {
    switch (status) {
      case 'Completada':
        return 'checkmark-circle';
      case 'En progreso':
        return 'time';
      default:
        return 'ellipse-outline';
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('es-ES', {
      month: 'short',
      day: 'numeric'
    });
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
        {/* Filter Buttons */}
        <View style={{
          marginBottom: scaleHeight(24),
        }}>
          <SegmentedButtons
            value={filter}
            onValueChange={(value) => setFilter(value as Filter)}
            buttons={[
              { value: 'all', label: 'Todas' },
              { value: 'pending', label: 'Pendientes' },
              { value: 'in-progress', label: 'En progreso' },
              { value: 'completed', label: 'Completadas' },
            ]}
            theme={{
              colors: {
                primary: '#9B7ED9',
                secondaryContainer: '#F5F0FA',
              },
            }}
          />
        </View>

        {/* Tasks List */}
        <View style={{
          gap: scaleHeight(16),
        }}>
          {filteredTasks.length === 0 ? (
            <View style={{
              alignItems: 'center',
              paddingVertical: scaleHeight(48),
            }}>
              <Ionicons name="folder-open-outline" size={scaleFont(48)} color="#C4B8D8" />
              <Text style={{
                fontSize: scaleFont(16),
                fontWeight: '700',
                color: '#4A4A68',
                marginTop: scaleHeight(12),
                marginBottom: scaleHeight(4),
              }}>No hay tareas</Text>
              <Text style={{
                fontSize: scaleFont(13),
                color: '#8E8EA9',
              }}>¡Agrega una nueva tarea para empezar!</Text>
            </View>
          ) : (
            filteredTasks.map(task => (
              <Card key={task.id} style={{
                borderRadius: scaleWidth(16),
                backgroundColor: '#FFFFFF',
                shadowColor: '#9B7ED9',
                shadowOffset: { width: 0, height: scaleHeight(2) },
                shadowOpacity: 0.06,
                shadowRadius: scaleWidth(8),
                elevation: 2,
                overflow: 'hidden',
              }}>
                <View style={{
                  width: scaleWidth(4),
                  height: '100%',
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  backgroundColor: '#9B7ED9',
                }} />
                <Card.Content style={{
                  paddingLeft: scaleWidth(16),
                }}>
                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: scaleHeight(6),
                  }}>
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: scaleWidth(10),
                      flex: 1,
                      marginRight: scaleWidth(10),
                    }}>
                      <Ionicons 
                        name={getStatusIcon(task.status) as any} 
                        size={scaleFont(20)} 
                        color={task.status === 'Completada' ? '#A8E6CF' : '#C4B8D8'} 
                      />
                      <Text style={[
                        {
                          fontSize: scaleFont(16),
                          fontWeight: '700',
                          color: '#4A4A68',
                          flex: 1,
                        },
                        task.status === 'Completada' && {
                          textDecorationLine: 'line-through',
                          color: '#8E8EA9',
                        }
                      ]}>{task.name}</Text>
                    </View>
                    <View style={[{
                      paddingHorizontal: scaleWidth(10),
                      paddingVertical: scaleHeight(4),
                      borderRadius: scaleWidth(8),
                    }, { backgroundColor: getPriorityColor(task.priority) }]}>
                      <Text style={{
                        fontSize: scaleFont(12),
                        fontWeight: '600',
                        color: '#4A4A68',
                      }}>{task.priority}</Text>
                    </View>
                  </View>
                  <Text style={{
                    fontSize: scaleFont(13),
                    color: '#8E8EA9',
                    marginBottom: scaleHeight(4),
                  }}>{task.subject}</Text>
                  {task.description ? (
                    <Text style={{
                      fontSize: scaleFont(13),
                      color: '#8E8EA9',
                      lineHeight: scaleHeight(18),
                      marginBottom: scaleHeight(10),
                    }} numberOfLines={2}>{task.description}</Text>
                  ) : null}
                  <View style={{
                    flexDirection: 'row',
                    gap: scaleWidth(16),
                  }}>
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: scaleWidth(5),
                    }}>
                      <Ionicons name="calendar-outline" size={scaleFont(14)} color="#8E8EA9" />
                      <Text style={{
                        fontSize: scaleFont(12),
                        color: '#8E8EA9',
                        fontWeight: '500',
                      }}>{formatDate(task.date)}</Text>
                    </View>
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: scaleWidth(5),
                    }}>
                      <Ionicons name="time-outline" size={scaleFont(14)} color="#8E8EA9" />
                      <Text style={{
                        fontSize: scaleFont(12),
                        color: '#8E8EA9',
                        fontWeight: '500',
                      }}>{task.time}</Text>
                    </View>
                    <View style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: scaleWidth(5),
                    }}>
                      <Ionicons name="hourglass-outline" size={scaleFont(14)} color="#8E8EA9" />
                      <Text style={{
                        fontSize: scaleFont(12),
                        color: '#8E8EA9',
                        fontWeight: '500',
                      }}>{task.estimatedTime}</Text>
                    </View>
                  </View>
                </Card.Content>
              </Card>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
};
