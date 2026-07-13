import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { Card, FAB } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainTabParamList } from '../../App';
import { useAppContext } from '../context/AppContext';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths } from 'date-fns';
import { es } from 'date-fns/locale';
import { scaleWidth, scaleHeight, scaleFont, SCREEN_WIDTH } from '../utils/responsive';

type CalendarScreenNavigationProp = NativeStackNavigationProp<MainTabParamList, 'Calendar'>;

export const CalendarScreen: React.FC = () => {
  const navigation = useNavigation<CalendarScreenNavigationProp>();
  const { tasks, events } = useAppContext();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
  const firstDayOfMonth = monthStart.getDay();
  const weekDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  const getEventsForDate = (date: Date) => {
    const tasksOnDate = tasks.filter(task => isSameDay(task.date, date));
    const eventsOnDate = events.filter(event => isSameDay(event.date, date));
    return [...tasksOnDate.map(t => ({ ...t, type: 'Tarea' as const })), ...eventsOnDate];
  };

  const selectedEvents = getEventsForDate(selectedDate);

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case 'Tarea':
        return '#0F52BA';
      case 'Examen':
        return '#EF4444';
      case 'Presentación':
        return '#F59E0B';
      case 'Recordatorio':
        return '#10B981';
      default:
        return '#0F52BA';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F52BA" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Calendario Académico</Text>
      </View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Calendar Card */}
        <View style={styles.calendarCard}>
          {/* Month Navigation */}
          <View style={styles.calendarHeader}>
            <TouchableOpacity 
              style={styles.navButton}
              onPress={() => setCurrentMonth(subMonths(currentMonth, 1))}
            >
              <Ionicons name="chevron-back" size={scaleFont(24)} color="#0F52BA" />
            </TouchableOpacity>
            <Text style={styles.monthYear}>
              {format(currentMonth, 'MMMM yyyy', { locale: es })}
            </Text>
            <TouchableOpacity 
              style={styles.navButton}
              onPress={() => setCurrentMonth(addMonths(currentMonth, 1))}
            >
              <Ionicons name="chevron-forward" size={scaleFont(24)} color="#0F52BA" />
            </TouchableOpacity>
          </View>

          {/* Week Days */}
          <View style={styles.weekDays}>
            {weekDays.map(day => (
              <Text key={day} style={styles.weekDayText}>{day}</Text>
            ))}
          </View>

          {/* Days Grid */}
          <View style={styles.daysGrid}>
            {Array.from({ length: firstDayOfMonth }).map((_, index) => (
              <View key={`empty-${index}`} style={styles.dayCell} />
            ))}
            {daysInMonth.map(day => {
              const hasEvents = getEventsForDate(day).length > 0;
              const isSelected = isSameDay(day, selectedDate);
              const isToday = isSameDay(day, new Date());
              
              return (
                <TouchableOpacity
                  key={day.toISOString()}
                  style={[
                    styles.dayCell,
                    isSelected && styles.selectedDay,
                    isToday && !isSelected && styles.today,
                  ]}
                  onPress={() => setSelectedDate(day)}
                  activeOpacity={0.7}
                >
                  <Text style={[
                    styles.dayText,
                    isSelected && styles.selectedDayText,
                    isToday && !isSelected && styles.todayText,
                  ]}>
                    {format(day, 'd')}
                  </Text>
                  {hasEvents && (
                    <View style={[
                      styles.eventDot, 
                      isSelected && styles.selectedEventDot,
                      { backgroundColor: isSelected ? '#FFFFFF' : '#0F52BA' }
                    ]} />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Events Section */}
        <View style={styles.eventsSection}>
          <View style={styles.eventsHeader}>
            <Text style={styles.eventsTitle}>
              {format(selectedDate, "EEEE, d 'de' MMMM", { locale: es })}
            </Text>
            <Text style={styles.eventsCount}>
              {selectedEvents.length} {selectedEvents.length === 1 ? 'evento' : 'eventos'}
            </Text>
          </View>

          {selectedEvents.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.emptyIconContainer}>
                <Ionicons name="calendar-outline" size={scaleFont(64)} color="#CBD5E1" />
              </View>
              <Text style={styles.emptyText}>No hay actividades</Text>
              <Text style={styles.emptySubtext}>Agrega una tarea para este día</Text>
            </View>
          ) : (
            <View style={styles.eventsList}>
              {selectedEvents.map((event, index) => (
                <Card key={index} style={styles.eventCard}>
                  <Card.Content style={styles.eventContent}>
                    <View style={[
                      styles.eventIndicator, 
                      { backgroundColor: getEventTypeColor(event.type) }
                    ]} />
                    <View style={styles.eventInfo}>
                      <Text style={styles.eventType}>{event.type}</Text>
                      <Text style={styles.eventName}>{event.name || event.title}</Text>
                      <Text style={styles.eventSubject}>{event.subject}</Text>
                      <View style={styles.eventTimeContainer}>
                        <Ionicons name="time-outline" size={scaleFont(14)} color="#94A3B8" />
                        <Text style={styles.eventTime}>{event.time}</Text>
                      </View>
                    </View>
                  </Card.Content>
                </Card>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      <FAB
        icon={(props) => <Ionicons name="add" size={scaleFont(24)} color="#FFFFFF" />}
        style={styles.fab}
        onPress={() => navigation.navigate('NewTask' as any)}
        theme={{ colors: { accent: '#0F52BA' } }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
  },
  header: {
    width: '100%',
    maxWidth: scaleWidth(600),
    backgroundColor: '#0F52BA',
    paddingTop: scaleHeight(60),
    paddingBottom: scaleHeight(32),
    paddingHorizontal: scaleWidth(24),
    borderBottomLeftRadius: scaleWidth(32),
    borderBottomRightRadius: scaleWidth(32),
  },
  title: {
    fontSize: scaleFont(28),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    width: '100%',
  },
  scrollContent: {
    paddingBottom: scaleHeight(100),
    alignItems: 'center',
  },
  calendarCard: {
    width: '100%',
    maxWidth: scaleWidth(560),
    backgroundColor: '#FFFFFF',
    marginHorizontal: scaleWidth(20),
    marginTop: scaleHeight(24),
    borderRadius: scaleWidth(24),
    padding: scaleWidth(20),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(4) },
    shadowOpacity: 0.08,
    shadowRadius: scaleWidth(16),
    elevation: 4,
  },
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scaleHeight(20),
  },
  navButton: {
    width: scaleWidth(44),
    height: scaleWidth(44),
    borderRadius: scaleWidth(12),
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  monthYear: {
    fontSize: scaleFont(20),
    fontWeight: '700',
    color: '#0F172A',
    textTransform: 'capitalize',
  },
  weekDays: {
    flexDirection: 'row',
    marginBottom: scaleHeight(12),
  },
  weekDayText: {
    flex: 1,
    textAlign: 'center',
    fontSize: scaleFont(13),
    fontWeight: '700',
    color: '#94A3B8',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: scaleWidth(12),
  },
  selectedDay: {
    backgroundColor: '#0F52BA',
  },
  today: {
    backgroundColor: '#E6F0FF',
  },
  dayText: {
    fontSize: scaleFont(16),
    color: '#0F172A',
    fontWeight: '500',
  },
  selectedDayText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  todayText: {
    color: '#0F52BA',
    fontWeight: '700',
  },
  eventDot: {
    width: scaleWidth(6),
    height: scaleWidth(6),
    borderRadius: scaleWidth(3),
    marginTop: scaleHeight(4),
  },
  selectedEventDot: {
    backgroundColor: '#FFFFFF',
  },
  eventsSection: {
    width: '100%',
    maxWidth: scaleWidth(560),
    paddingHorizontal: scaleWidth(20),
    marginTop: scaleHeight(28),
  },
  eventsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scaleHeight(16),
  },
  eventsTitle: {
    fontSize: scaleFont(18),
    fontWeight: '700',
    color: '#0F172A',
    textTransform: 'capitalize',
  },
  eventsCount: {
    fontSize: scaleFont(14),
    color: '#64748B',
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: scaleHeight(48),
  },
  emptyIconContainer: {
    width: scaleWidth(100),
    height: scaleWidth(100),
    backgroundColor: '#F1F5F9',
    borderRadius: scaleWidth(24),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scaleHeight(16),
  },
  emptyText: {
    fontSize: scaleFont(18),
    fontWeight: '700',
    color: '#334155',
    marginBottom: scaleHeight(4),
  },
  emptySubtext: {
    fontSize: scaleFont(14),
    color: '#94A3B8',
  },
  eventsList: {
    gap: scaleHeight(12),
  },
  eventCard: {
    borderRadius: scaleWidth(16),
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(2) },
    shadowOpacity: 0.06,
    shadowRadius: scaleWidth(8),
    elevation: 2,
  },
  eventContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: scaleHeight(4),
  },
  eventIndicator: {
    width: scaleWidth(5),
    height: scaleHeight(60),
    borderRadius: scaleWidth(2.5),
    marginRight: scaleWidth(16),
  },
  eventInfo: {
    flex: 1,
  },
  eventType: {
    fontSize: scaleFont(12),
    fontWeight: '700',
    marginBottom: scaleHeight(2),
  },
  eventName: {
    fontSize: scaleFont(16),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: scaleHeight(4),
  },
  eventSubject: {
    fontSize: scaleFont(14),
    color: '#64748B',
    marginBottom: scaleHeight(6),
  },
  eventTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(4),
  },
  eventTime: {
    fontSize: scaleFont(13),
    color: '#94A3B8',
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    right: scaleWidth(24),
    bottom: scaleHeight(24),
    backgroundColor: '#0F52BA',
    width: scaleWidth(60),
    height: scaleWidth(60),
    borderRadius: scaleWidth(30),
    elevation: 8,
    shadowColor: '#0F52BA',
    shadowOffset: { width: 0, height: scaleHeight(6) },
    shadowOpacity: 0.3,
    shadowRadius: scaleWidth(12),
  },
});
