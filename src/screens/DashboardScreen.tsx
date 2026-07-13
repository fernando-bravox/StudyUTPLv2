import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { Card } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainTabParamList } from '../../App';
import { useAppContext } from '../context/AppContext';
import { motivationalQuotes } from '../data/sampleData';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { scaleWidth, scaleHeight, scaleFont, SCREEN_WIDTH } from '../utils/responsive';

type DashboardScreenNavigationProp = NativeStackNavigationProp<MainTabParamList, 'Dashboard'>;

export const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<DashboardScreenNavigationProp>();
  const { user, tasks } = useAppContext();

  const today = new Date();
  const todayDate = format(today, "EEEE, d 'de' MMMM", { locale: es });
  const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
  const pendingTasks = tasks.filter(t => t.status !== 'Completada').slice(0, 3);
  const completedTasks = tasks.filter(t => t.status === 'Completada').length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const quickAccess = [
    { icon: 'checkmark-circle-outline', label: 'Mis tareas', screen: 'Tasks', gradient: '#3B82F6' },
    { icon: 'calendar-outline', label: 'Calendario', screen: 'Calendar', gradient: '#8B5CF6' },
    { icon: 'stats-chart-outline', label: 'Estadísticas', screen: 'Stats', gradient: '#10B981' },
    { icon: 'person-outline', label: 'Perfil', screen: 'Profile', gradient: '#0F172A' },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={true} contentContainerStyle={styles.scrollContent}>
      <StatusBar barStyle="light-content" backgroundColor="#0F52BA" />
      
      {/* Header con diseño moderno */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.userInfo}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.charAt(0)?.toUpperCase() || 'E'}
              </Text>
            </View>
            <View>
              <Text style={styles.welcome}>¡Hola, {user?.name?.split(' ')[0] || 'Estudiante'}!</Text>
              <Text style={styles.date}>{todayDate}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <View style={styles.notificationIcon}>
              <Ionicons name="notifications-outline" size={scaleFont(22)} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Tarjeta de progreso */}
      <View style={styles.progressCardContainer}>
        <Card style={styles.progressCard}>
          <Card.Content style={styles.progressCardContent}>
            <View style={styles.progressHeader}>
              <View>
                <Text style={styles.progressTitle}>Tu progreso</Text>
                <Text style={styles.progressSubtitle}>Esta semana</Text>
              </View>
              <View style={styles.progressCircle}>
                <Text style={styles.progressPercentage}>{Math.round(progress)}%</Text>
              </View>
            </View>
            <View style={styles.progressBarContainer}>
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
            </View>
            <View style={styles.progressStats}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{completedTasks}</Text>
                <Text style={styles.statLabel}>Completadas</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{totalTasks - completedTasks}</Text>
                <Text style={styles.statLabel}>Pendientes</Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      </View>

      {/* Acceso rápido */}
      <View style={styles.quickAccessContainer}>
        <Text style={styles.sectionTitle}>Acceso rápido</Text>
        <View style={styles.quickAccessGrid}>
          {quickAccess.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.quickAccessCard}
              activeOpacity={0.7}
              onPress={() => {
                if (['Tasks', 'Calendar', 'Stats', 'Profile'].includes(item.screen)) {
                  navigation.navigate(item.screen as any);
                }
              }}
            >
              <View style={[styles.iconContainer, { backgroundColor: `${item.gradient}15` }]}>
                <Ionicons 
                  name={item.icon} 
                  size={scaleFont(26)} 
                  color={item.gradient} 
                />
              </View>
              <Text style={styles.quickAccessLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Próximas tareas */}
      <View style={styles.tasksContainer}>
        <View style={styles.tasksHeader}>
          <Text style={styles.sectionTitle}>Próximas tareas</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Tasks')}>
            <Text style={styles.seeAll}>Ver todas →</Text>
          </TouchableOpacity>
        </View>
        {pendingTasks.length > 0 ? (
          pendingTasks.map(task => (
            <Card key={task.id} style={styles.taskCard}>
              <Card.Content style={styles.taskContent}>
                <View style={[styles.taskIndicator, { backgroundColor: task.color }]} />
                <View style={styles.taskInfo}>
                  <Text style={styles.taskName}>{task.name}</Text>
                  <Text style={styles.taskSubject}>{task.subject}</Text>
                  <View style={styles.taskMeta}>
                    <View style={styles.dateTimeContainer}>
                      <Ionicons name="calendar-outline" size={scaleFont(14)} color="#94A3B8" />
                      <Text style={styles.taskDate}>{format(task.date, 'dd/MM')} • {task.time}</Text>
                    </View>
                    <View style={[
                      styles.priorityBadge, 
                      { 
                        backgroundColor: task.priority === 'Alta' 
                          ? '#FEE2E2' 
                          : task.priority === 'Media' 
                            ? '#FEF3C7' 
                            : '#D1FAE5' 
                      }
                    ]}>
                      <Text style={[
                        styles.priorityText, 
                        { 
                          color: task.priority === 'Alta' 
                            ? '#DC2626' 
                            : task.priority === 'Media' 
                              ? '#D97706' 
                              : '#059669' 
                        }
                      ]}>
                        {task.priority}
                      </Text>
                    </View>
                  </View>
                </View>
              </Card.Content>
            </Card>
          ))
        ) : (
          <Card style={styles.emptyTasksCard}>
            <Card.Content style={styles.emptyTasksContent}>
              <Ionicons name="checkmark-done-circle-outline" size={scaleFont(48)} color="#CBD5E1" />
              <Text style={styles.emptyText}>¡No tienes tareas pendientes!</Text>
            </Card.Content>
          </Card>
        )}
      </View>

      {/* Frase motivacional */}
      <View style={styles.quoteContainer}>
        <Card style={styles.quoteCard}>
          <Card.Content style={styles.quoteContent}>
            <Ionicons name="bulb-outline" size={scaleFont(28)} color="#FFFFFF" />
            <Text style={styles.quoteText}>"{randomQuote}"</Text>
          </Card.Content>
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    alignItems: 'center',
  },
  header: {
    width: '100%',
    maxWidth: scaleWidth(600),
    backgroundColor: '#0F52BA',
    paddingTop: scaleHeight(50),
    paddingBottom: scaleHeight(60),
    borderBottomLeftRadius: scaleWidth(32),
    borderBottomRightRadius: scaleWidth(32),
  },
  headerContent: {
    paddingHorizontal: scaleWidth(24),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(16),
  },
  avatar: {
    width: scaleWidth(52),
    height: scaleWidth(52),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: scaleWidth(26),
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: scaleFont(22),
    fontWeight: '700',
    color: '#FFFFFF',
  },
  welcome: {
    fontSize: scaleFont(20),
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: scaleHeight(2),
  },
  date: {
    fontSize: scaleFont(14),
    color: 'rgba(255, 255, 255, 0.8)',
    textTransform: 'capitalize',
  },
  notificationIcon: {
    width: scaleWidth(44),
    height: scaleWidth(44),
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: scaleWidth(22),
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressCardContainer: {
    paddingHorizontal: scaleWidth(20),
    marginTop: -scaleHeight(40),
    width: '100%',
    maxWidth: scaleWidth(600),
  },
  progressCard: {
    width: '100%',
    borderRadius: scaleWidth(24),
    backgroundColor: '#FFFFFF',
    elevation: 8,
    shadowColor: '#0F52BA',
    shadowOffset: { width: 0, height: scaleHeight(6) },
    shadowOpacity: 0.1,
    shadowRadius: scaleWidth(16),
  },
  progressCardContent: {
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
    marginBottom: scaleHeight(20),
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
  progressStats: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: scaleWidth(40),
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: scaleFont(24),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: scaleHeight(4),
  },
  statLabel: {
    fontSize: scaleFont(13),
    color: '#64748B',
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    backgroundColor: '#E2E8F0',
  },
  sectionTitle: {
    fontSize: scaleFont(18),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: scaleHeight(16),
  },
  quickAccessContainer: {
    paddingHorizontal: scaleWidth(20),
    paddingTop: scaleHeight(28),
    paddingBottom: scaleHeight(8),
    width: '100%',
    maxWidth: scaleWidth(600),
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: scaleWidth(12),
  },
  quickAccessCard: {
    width: (Math.min(SCREEN_WIDTH, scaleWidth(600)) - scaleWidth(52)) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: scaleWidth(20),
    padding: scaleWidth(20),
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(2) },
    shadowOpacity: 0.06,
    shadowRadius: scaleWidth(8),
    elevation: 2,
  },
  iconContainer: {
    width: scaleWidth(56),
    height: scaleWidth(56),
    borderRadius: scaleWidth(16),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  quickAccessLabel: {
    fontSize: scaleFont(14),
    fontWeight: '600',
    color: '#334155',
    textAlign: 'center',
  },
  tasksContainer: {
    paddingHorizontal: scaleWidth(20),
    paddingTop: scaleHeight(20),
    paddingBottom: scaleHeight(8),
    width: '100%',
    maxWidth: scaleWidth(600),
  },
  tasksHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  seeAll: {
    fontSize: scaleFont(14),
    color: '#0F52BA',
    fontWeight: '600',
  },
  taskCard: {
    width: '100%',
    marginBottom: scaleHeight(12),
    borderRadius: scaleWidth(18),
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(2) },
    shadowOpacity: 0.06,
    shadowRadius: scaleWidth(12),
    elevation: 3,
  },
  taskContent: {
    flexDirection: 'row',
    paddingVertical: scaleHeight(4),
  },
  taskIndicator: {
    width: scaleWidth(5),
    borderRadius: scaleWidth(2.5),
    marginRight: scaleWidth(16),
    marginVertical: scaleHeight(4),
  },
  taskInfo: {
    flex: 1,
  },
  taskName: {
    fontSize: scaleFont(16),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: scaleHeight(4),
  },
  taskSubject: {
    fontSize: scaleFont(14),
    color: '#64748B',
    marginBottom: scaleHeight(10),
  },
  taskMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(6),
  },
  taskDate: {
    fontSize: scaleFont(13),
    color: '#94A3B8',
    fontWeight: '500',
  },
  priorityBadge: {
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(4),
    borderRadius: scaleWidth(8),
  },
  priorityText: {
    fontSize: scaleFont(12),
    fontWeight: '700',
  },
  emptyTasksCard: {
    borderRadius: scaleWidth(18),
    backgroundColor: '#F8FAFC',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
  },
  emptyTasksContent: {
    alignItems: 'center',
    paddingVertical: scaleHeight(32),
    gap: scaleHeight(12),
  },
  emptyText: {
    fontSize: scaleFont(15),
    color: '#64748B',
    fontWeight: '500',
  },
  quoteContainer: {
    paddingHorizontal: scaleWidth(20),
    paddingTop: scaleHeight(12),
    paddingBottom: scaleHeight(32),
    width: '100%',
    maxWidth: scaleWidth(600),
  },
  quoteCard: {
    width: '100%',
    borderRadius: scaleWidth(20),
    backgroundColor: '#0F172A',
    elevation: 4,
  },
  quoteContent: {
    padding: scaleWidth(24),
    gap: scaleHeight(12),
  },
  quoteText: {
    fontSize: scaleFont(16),
    fontStyle: 'italic',
    color: '#FFFFFF',
    lineHeight: scaleHeight(26),
    fontWeight: '500',
  },
});
