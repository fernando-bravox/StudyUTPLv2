import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, StatusBar } from 'react-native';
import { Card } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import { useAppContext } from '../context/AppContext';
import { sampleStats } from '../data/sampleData';
import { scaleWidth, scaleHeight, scaleFont, SCREEN_WIDTH } from '../utils/responsive';

const screenWidth = Math.min(Dimensions.get('window').width, scaleWidth(600));

export const StatsScreen: React.FC = () => {
  const { tasks } = useAppContext();
  const completedTasks = tasks.filter(t => t.status === 'Completada').length;
  const pendingTasks = tasks.filter(t => t.status !== 'Completada').length;
  const totalTasks = tasks.length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const chartData = {
    labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    datasets: [
      {
        data: sampleStats.weeklyProductivity,
        color: (opacity = 1) => `rgba(15, 82, 186, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: '#FFFFFF',
    backgroundGradientFrom: '#FFFFFF',
    backgroundGradientTo: '#FFFFFF',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(15, 82, 186, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
    style: {
      borderRadius: scaleWidth(20),
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#0F52BA',
    },
  };

  const stats = [
    { label: 'Completadas', value: completedTasks, color: '#10B981', icon: 'checkmark-circle' },
    { label: 'Pendientes', value: pendingTasks, color: '#F59E0B', icon: 'hourglass-outline' },
    { label: 'Tiempo de estudio', value: `${sampleStats.studyTime}h`, color: '#0F52BA', icon: 'time-outline' },
    { label: 'Cumplimiento', value: `${completionRate}%`, color: '#8B5CF6', icon: 'analytics-outline' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F52BA" />
      
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Estadísticas</Text>
          <Text style={styles.subtitle}>Tu rendimiento académico</Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <Card key={index} style={styles.statCard}>
              <Card.Content style={styles.statContent}>
                <View style={[styles.iconContainer, { backgroundColor: `${stat.color}15` }]}>
                  <Ionicons name={stat.icon as any} size={scaleFont(28)} color={stat.color} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </Card.Content>
            </Card>
          ))}
        </View>

        {/* Chart Card */}
        <Card style={styles.chartCard}>
          <Card.Content style={styles.chartContent}>
            <View style={styles.chartHeader}>
              <View>
                <Text style={styles.chartTitle}>Productividad semanal</Text>
                <Text style={styles.chartSubtitle}>Tus actividades completadas</Text>
              </View>
              <Ionicons name="trending-up" size={scaleFont(28)} color="#0F52BA" />
            </View>
            <LineChart
              data={chartData}
              width={screenWidth - scaleWidth(88)}
              height={scaleHeight(220)}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </Card.Content>
        </Card>

        {/* Progress Card */}
        <Card style={styles.progressCard}>
          <Card.Content style={styles.progressContent}>
            <View style={styles.progressHeader}>
              <View>
                <Text style={styles.progressTitle}>Meta del mes</Text>
                <Text style={styles.progressSubtitle}>Sigue así, vas muy bien!</Text>
              </View>
              <View style={styles.progressCircle}>
                <Text style={styles.progressPercentage}>{completionRate}%</Text>
              </View>
            </View>
            <View style={styles.progressBarContainer}>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${completionRate}%` }]} />
              </View>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    paddingBottom: scaleHeight(40),
    alignItems: 'center',
  },
  header: {
    width: '100%',
    maxWidth: scaleWidth(600),
    backgroundColor: '#0F52BA',
    paddingTop: scaleHeight(60),
    paddingBottom: scaleHeight(40),
    paddingHorizontal: scaleWidth(24),
    borderBottomLeftRadius: scaleWidth(32),
    borderBottomRightRadius: scaleWidth(32),
  },
  title: {
    fontSize: scaleFont(28),
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: scaleHeight(4),
  },
  subtitle: {
    fontSize: scaleFont(16),
    color: 'rgba(255, 255, 255, 0.85)',
    fontWeight: '500',
  },
  statsGrid: {
    width: '100%',
    maxWidth: scaleWidth(560),
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: scaleWidth(20),
    marginTop: scaleHeight(24),
    gap: scaleWidth(12),
  },
  statCard: {
    width: (Math.min(SCREEN_WIDTH, scaleWidth(560)) - scaleWidth(52)) / 2,
    borderRadius: scaleWidth(20),
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(2) },
    shadowOpacity: 0.06,
    shadowRadius: scaleWidth(8),
    elevation: 2,
  },
  statContent: {
    alignItems: 'center',
    paddingVertical: scaleHeight(20),
  },
  iconContainer: {
    width: scaleWidth(56),
    height: scaleWidth(56),
    borderRadius: scaleWidth(16),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  statValue: {
    fontSize: scaleFont(28),
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: scaleHeight(4),
  },
  statLabel: {
    fontSize: scaleFont(14),
    color: '#64748B',
    fontWeight: '600',
  },
  chartCard: {
    width: '100%',
    maxWidth: scaleWidth(560),
    marginHorizontal: scaleWidth(20),
    marginTop: scaleHeight(20),
    borderRadius: scaleWidth(24),
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(4) },
    shadowOpacity: 0.08,
    shadowRadius: scaleWidth(16),
    elevation: 4,
  },
  chartContent: {
    padding: scaleWidth(20),
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: scaleHeight(20),
  },
  chartTitle: {
    fontSize: scaleFont(18),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: scaleHeight(2),
  },
  chartSubtitle: {
    fontSize: scaleFont(14),
    color: '#64748B',
  },
  chart: {
    borderRadius: scaleWidth(20),
  },
  progressCard: {
    width: '100%',
    maxWidth: scaleWidth(560),
    marginHorizontal: scaleWidth(20),
    marginTop: scaleHeight(20),
    borderRadius: scaleWidth(24),
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(4) },
    shadowOpacity: 0.08,
    shadowRadius: scaleWidth(16),
    elevation: 4,
  },
  progressContent: {
    padding: scaleWidth(20),
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: scaleHeight(20),
  },
  progressTitle: {
    fontSize: scaleFont(18),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: scaleHeight(2),
  },
  progressSubtitle: {
    fontSize: scaleFont(14),
    color: '#64748B',
  },
  progressCircle: {
    width: scaleWidth(60),
    height: scaleWidth(60),
    borderRadius: scaleWidth(30),
    backgroundColor: '#0F52BA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressPercentage: {
    fontSize: scaleFont(18),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  progressBarContainer: {
    marginTop: scaleHeight(8),
  },
  progressTrack: {
    height: scaleHeight(10),
    backgroundColor: '#E2E8F0',
    borderRadius: scaleWidth(5),
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#0F52BA',
    borderRadius: scaleWidth(5),
  },
});
