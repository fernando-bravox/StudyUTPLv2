import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Card } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useAppContext } from '../context/AppContext';
import { sampleRecommendations } from '../data/sampleData';
import { useResponsive } from '../utils/responsive';

export const DashboardScreen: React.FC = () => {
  const { tasks } = useAppContext();
  const { width, isDesktop, scaleWidth, scaleHeight, scaleFont } = useResponsive();

  const completedTasks = tasks.filter(t => t.status === 'Completada').length;
  const pendingTasks = tasks.filter(t => t.status !== 'Completada').length;
  const todayTasks = tasks.filter(t => {
    const today = new Date();
    const taskDate = new Date(t.date);
    return taskDate.toDateString() === today.toDateString();
  }).length;

  const quickStats = [
    { label: 'Tareas Hoy', value: todayTasks, color: '#9B7ED9', icon: 'today' },
    { label: 'Completadas', value: completedTasks, color: '#A8E6CF', icon: 'checkmark-circle' },
    { label: 'Pendientes', value: pendingTasks, color: '#F5C8D5', icon: 'hourglass-outline' },
    { label: 'Total', value: tasks.length, color: '#FFF1C1', icon: 'folder-open' },
  ];

  const quickActions = [
    { title: 'Nueva Tarea', color: '#9B7ED9', icon: 'add' },
    { title: 'Ver Calendario', color: '#A8E6CF', icon: 'calendar' },
    { title: 'Estadísticas', color: '#F5C8D5', icon: 'stats-chart' },
    { title: 'Perfil', color: '#FFF1C1', icon: 'person' },
  ];

  const getCardWidth = () => {
    const availableWidth = Math.min(width, scaleWidth(900));
    if (isDesktop) {
      return (availableWidth - scaleWidth(48)) / 4;
    }
    return (availableWidth - scaleWidth(16)) / 2;
  };

  const cardWidth = getCardWidth();

  return (
    <View style={{
      flex: 1,
      backgroundColor: 'transparent',
      width: '100%',
      maxWidth: scaleWidth(1200),
      alignSelf: 'center',
      paddingHorizontal: isDesktop ? scaleWidth(8) : scaleWidth(4),
    }}>
      <ScrollView 
        style={{
          flex: 1,
          width: '100%',
        }}
        showsVerticalScrollIndicator={true}
        contentContainerStyle={{
          paddingBottom: scaleHeight(32),
          paddingTop: scaleHeight(8),
        }}
      >
        {/* Stats Grid */}
        <View style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: scaleWidth(18),
          marginBottom: scaleHeight(36),
        }}>
          {quickStats.map((stat, index) => (
          <Card key={index} style={{
            width: cardWidth,
            height: cardWidth,
            borderRadius: scaleWidth(20),
            backgroundColor: '#FFFFFF',
            shadowColor: stat.color,
            shadowOffset: { width: 0, height: scaleHeight(8) },
            shadowOpacity: 0.15,
            shadowRadius: scaleWidth(24),
            elevation: 8,
            borderWidth: 2,
            borderColor: '#F5F0FA',
          }}>
            <Card.Content style={{
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: scaleHeight(20),
              paddingHorizontal: scaleWidth(16),
              height: '100%',
            }}>
              <View style={[{
                width: scaleWidth(64),
                height: scaleWidth(64),
                borderRadius: scaleWidth(16),
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: scaleHeight(12),
                shadowColor: stat.color,
                shadowOffset: { width: 0, height: scaleHeight(3) },
                shadowOpacity: 0.15,
                shadowRadius: scaleWidth(10),
                elevation: 4,
              }, { backgroundColor: stat.color }]}>
                <Ionicons name={stat.icon as any} size={scaleFont(28)} color="#4A4A68" />
              </View>
              <Text style={{
                fontSize: scaleFont(32),
                fontWeight: '800',
                color: '#4A4A68',
                marginBottom: scaleHeight(6),
                letterSpacing: -0.5,
              }}>{stat.value}</Text>
              <Text style={{
                fontSize: scaleFont(14),
                color: '#8E8EA9',
                fontWeight: '600',
                textAlign: 'center',
                letterSpacing: 0.2,
              }}>{stat.label}</Text>
            </Card.Content>
          </Card>
        ))}
        </View>

        {/* Quick Actions */}
        <View style={{
          marginBottom: scaleHeight(20),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <Text style={{
            fontSize: scaleFont(18),
            fontWeight: '800',
            color: '#4A4A68',
            letterSpacing: -0.2,
          }}>Acciones Rápidas</Text>
        </View>
        <View style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: scaleWidth(18),
          marginBottom: scaleHeight(36),
        }}>
          {quickActions.map((action, index) => (
            <TouchableOpacity 
              key={index}
              style={{
                width: cardWidth,
                height: cardWidth,
                backgroundColor: '#FFFFFF',
                borderRadius: scaleWidth(20),
                padding: scaleWidth(16),
                alignItems: 'center',
                justifyContent: 'center',
                shadowColor: action.color,
                shadowOffset: { width: 0, height: scaleHeight(5) },
                shadowOpacity: 0.1,
                shadowRadius: scaleWidth(14),
                elevation: 6,
                borderWidth: 2,
                borderColor: '#F5F0FA',
              }}
              activeOpacity={0.7}
            >
              <View style={[{
                width: scaleWidth(64),
                height: scaleWidth(64),
                borderRadius: scaleWidth(16),
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: scaleHeight(12),
                shadowColor: action.color,
                shadowOffset: { width: 0, height: scaleHeight(3) },
                shadowOpacity: 0.15,
                shadowRadius: scaleWidth(10),
                elevation: 4,
              }, { backgroundColor: action.color }]}>
                <Ionicons name={action.icon as any} size={scaleFont(28)} color="#4A4A68" />
              </View>
              <Text style={{
                fontSize: scaleFont(14),
                fontWeight: '700',
                color: '#4A4A68',
                letterSpacing: 0.2,
              }}>{action.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Recommendations */}
        <View style={{
          marginBottom: scaleHeight(20),
        }}>
          <Text style={{
            fontSize: scaleFont(18),
            fontWeight: '800',
            color: '#4A4A68',
            letterSpacing: -0.2,
          }}>Recomendaciones</Text>
        </View>
        <View style={{
          gap: scaleHeight(16),
        }}>
          {sampleRecommendations.slice(0, 3).map(rec => (
          <Card key={rec.id} style={{
            borderRadius: scaleWidth(20),
            backgroundColor: '#FFFFFF',
            shadowColor: '#9B7ED9',
            shadowOffset: { width: 0, height: scaleHeight(5) },
            shadowOpacity: 0.08,
            shadowRadius: scaleWidth(16),
            elevation: 5,
            borderWidth: 2,
            borderColor: '#F5F0FA',
          }}>
            <Card.Content style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
              gap: scaleWidth(16),
              paddingVertical: scaleHeight(16),
            }}>
              <View style={{
                width: scaleWidth(56),
                height: scaleWidth(56),
                borderRadius: scaleWidth(18),
                backgroundColor: '#F5F0FA',
                justifyContent: 'center',
                alignItems: 'center',
                flexShrink: 0,
              }}>
                <Text style={{
                  fontSize: scaleFont(28),
                }}>{rec.icon}</Text>
              </View>
              <View style={{
                flex: 1,
              }}>
                <Text style={{
                  fontSize: scaleFont(16),
                  fontWeight: '700',
                  color: '#4A4A68',
                  marginBottom: scaleHeight(6),
                  letterSpacing: -0.1,
                }}>{rec.title}</Text>
                <Text style={{
                  fontSize: scaleFont(13),
                  color: '#8E8EA9',
                  lineHeight: scaleHeight(20),
                  fontWeight: '500',
                }}>{rec.description}</Text>
              </View>
            </Card.Content>
          </Card>
        ))}
        </View>
      </ScrollView>
    </View>
  );
};
