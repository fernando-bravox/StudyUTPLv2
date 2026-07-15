import React from 'react';
import { View, Text, ScrollView, Dimensions } from 'react-native';
import { Card } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { useAppContext } from '../context/AppContext';
import { sampleStats } from '../data/sampleData';
import { useResponsive } from '../utils/responsive';

export const StatsScreen: React.FC = () => {
  const { tasks } = useAppContext();
  const { scaleWidth, scaleHeight, scaleFont, width } = useResponsive();
  const screenWidth = Math.min(width, scaleWidth(800));
  const completedTasks = tasks.filter(t => t.status === 'Completada').length;
  const pendingTasks = tasks.filter(t => t.status !== 'Completada').length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const getCardWidth = () => {
    const availableWidth = Math.min(width, scaleWidth(600));
    if (width >= 768) {
      return (availableWidth - scaleWidth(48)) / 4;
    }
    return (availableWidth - scaleWidth(16)) / 2;
  };
  
  const cardWidth = getCardWidth();

  const chartData = {
    labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    datasets: [
      {
        data: sampleStats.weeklyProductivity,
        color: (opacity = 1) => `rgba(155, 126, 217, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#FFFFFF',
    backgroundGradientFrom: '#FFFFFF',
    backgroundGradientTo: '#FFFFFF',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(155, 126, 217, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(142, 142, 169, ${opacity})`,
    style: {
      borderRadius: scaleWidth(20),
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#9B7ED9',
    },
  };

  const stats = [
    { label: 'Completadas', value: completedTasks, color: '#A8E6CF', icon: 'checkmark-circle' },
    { label: 'Pendientes', value: pendingTasks, color: '#FFF1C1', icon: 'hourglass-outline' },
    { label: 'Tiempo de estudio', value: `${sampleStats.studyTime}h`, color: '#F5C8D5', icon: 'time-outline' },
    { label: 'Cumplimiento', value: `${completionRate}%`, color: '#9B7ED9', icon: 'analytics-outline' },
  ];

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
        {/* Stats Grid */}
        <View style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: scaleWidth(16),
          marginBottom: scaleHeight(20),
        }}>
          {stats.map((stat, index) => (
            <Card key={index} style={{
              width: cardWidth,
              borderRadius: scaleWidth(20),
              backgroundColor: '#FFFFFF',
              shadowColor: '#9B7ED9',
              shadowOffset: { width: 0, height: scaleHeight(2) },
              shadowOpacity: 0.06,
              shadowRadius: scaleWidth(8),
              elevation: 2,
            }}>
              <Card.Content style={{
                alignItems: 'center',
                paddingVertical: scaleHeight(24),
              }}>
                <View style={[{
                  width: scaleWidth(56),
                  height: scaleWidth(56),
                  borderRadius: scaleWidth(16),
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: scaleHeight(12),
                }, { backgroundColor: stat.color }]}>
                  <Ionicons name={stat.icon as any} size={scaleFont(28)} color="#4A4A68" />
                </View>
                <Text style={{
                  fontSize: scaleFont(28),
                  fontWeight: '800',
                  color: '#4A4A68',
                  marginBottom: scaleHeight(4),
                }}>{stat.value}</Text>
                <Text style={{
                  fontSize: scaleFont(14),
                  color: '#8E8EA9',
                  fontWeight: '600',
                }}>{stat.label}</Text>
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* Chart Card */}
        <Card style={{
          borderRadius: scaleWidth(24),
          backgroundColor: '#FFFFFF',
          shadowColor: '#9B7ED9',
          shadowOffset: { width: 0, height: scaleHeight(4) },
          shadowOpacity: 0.08,
          shadowRadius: scaleWidth(16),
          elevation: 4,
          marginBottom: scaleHeight(20),
        }}>
          <Card.Content style={{
            padding: scaleWidth(20),
          }}>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: scaleHeight(20),
            }}>
              <View>
                <Text style={{
                  fontSize: scaleFont(20),
                  fontWeight: '800',
                  color: '#4A4A68',
                  marginBottom: scaleHeight(2),
                }}>Productividad semanal</Text>
                <Text style={{
                  fontSize: scaleFont(14),
                  color: '#8E8EA9',
                }}>Tus actividades completadas</Text>
              </View>
              <Ionicons name="trending-up" size={scaleFont(28)} color="#9B7ED9" />
            </View>
            <LineChart
              data={chartData}
              width={screenWidth - scaleWidth(88)}
              height={scaleHeight(220)}
              chartConfig={chartConfig}
              bezier
              style={{
                borderRadius: scaleWidth(20),
              }}
            />
          </Card.Content>
        </Card>

        {/* Progress Card */}
        <Card style={{
          borderRadius: scaleWidth(24),
          backgroundColor: '#FFFFFF',
          shadowColor: '#9B7ED9',
          shadowOffset: { width: 0, height: scaleHeight(4) },
          shadowOpacity: 0.08,
          shadowRadius: scaleWidth(16),
          elevation: 4,
        }}>
          <Card.Content style={{
            padding: scaleWidth(20),
          }}>
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: scaleHeight(20),
            }}>
              <View>
                <Text style={{
                  fontSize: scaleFont(20),
                  fontWeight: '800',
                  color: '#4A4A68',
                  marginBottom: scaleHeight(2),
                }}>Meta del mes</Text>
                <Text style={{
                  fontSize: scaleFont(14),
                  color: '#8E8EA9',
                }}>Sigue así, vas muy bien!</Text>
              </View>
              <View style={{
                width: scaleWidth(60),
                height: scaleWidth(60),
                borderRadius: scaleWidth(30),
                backgroundColor: '#9B7ED9',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <Text style={{
                  fontSize: scaleFont(18),
                  fontWeight: '700',
                  color: '#FFFFFF',
                }}>{completionRate}%</Text>
              </View>
            </View>
            <View style={{
              marginTop: scaleHeight(8),
            }}>
              <View style={{
                height: scaleHeight(10),
                backgroundColor: '#E6D7F5',
                borderRadius: scaleWidth(5),
                overflow: 'hidden',
              }}>
                <View style={{
                  height: '100%',
                  backgroundColor: '#9B7ED9',
                  borderRadius: scaleWidth(5),
                  width: `${completionRate}%`,
                }} />
              </View>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
};
