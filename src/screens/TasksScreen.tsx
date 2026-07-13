import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Card, Searchbar, FAB } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { MainTabParamList } from '../../App';
import { useAppContext } from '../context/AppContext';
import { Task, Priority, Status } from '../types';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { scaleWidth, scaleHeight, scaleFont, SCREEN_WIDTH } from '../utils/responsive';

type TasksScreenNavigationProp = NativeStackNavigationProp<MainTabParamList, 'Tasks'>;

type Filter = 'Todas' | 'Hoy' | 'Mañana' | 'Esta semana' | 'Pendientes' | 'Completadas';

const FILTERS: Filter[] = ['Todas', 'Hoy', 'Mañana', 'Esta semana', 'Pendientes', 'Completadas'];

const getPriorityColor = (priority: Priority) => {
  switch (priority) {
    case 'Alta':
      return '#EF4444';
    case 'Media':
      return '#F59E0B';
    case 'Baja':
      return '#10B981';
    default:
      return '#64748B';
  }
};

const getStatusColor = (status: Status) => {
  switch (status) {
    case 'Pendiente':
      return '#EF4444';
    case 'En progreso':
      return '#F59E0B';
    case 'Completada':
      return '#10B981';
    default:
      return '#64748B';
  }
};

const getStatusBg = (status: Status) => {
  switch (status) {
    case 'Pendiente':
      return '#FEE2E2';
    case 'En progreso':
      return '#FEF3C7';
    case 'Completada':
      return '#D1FAE5';
    default:
      return '#F1F5F9';
  }
};

export const TasksScreen: React.FC = () => {
  const navigation = useNavigation<TasksScreenNavigationProp>();
  const { tasks, updateTask, deleteTask } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [currentFilter, setCurrentFilter] = useState<Filter>('Todas');

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.subject.toLowerCase().includes(searchQuery.toLowerCase());
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    let matchesFilter = true;

    switch (currentFilter) {
      case 'Hoy':
        matchesFilter = task.date >= today && task.date < tomorrow;
        break;
      case 'Mañana':
        matchesFilter = task.date >= tomorrow && task.date < new Date(tomorrow.setDate(tomorrow.getDate() + 1));
        break;
      case 'Esta semana':
        matchesFilter = task.date >= today && task.date < nextWeek;
        break;
      case 'Pendientes':
        matchesFilter = task.status !== 'Completada';
        break;
      case 'Completadas':
        matchesFilter = task.status === 'Completada';
        break;
    }

    return matchesSearch && matchesFilter;
  });

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Mis Tareas</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="filter-outline" size={scaleFont(20)} color="#0F52BA" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="notifications-outline" size={scaleFont(20)} color="#0F52BA" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Searchbar */}
        <View style={styles.searchContainer}>
          <Searchbar
            placeholder="Buscar tareas..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchBar}
            inputStyle={styles.searchInput}
            iconColor="#0F52BA"
            placeholderTextColor="#94A3B8"
          />
        </View>

        {/* Filters */}
        <View style={styles.filtersContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersScroll}
          >
            {FILTERS.map((filter) => (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterChip,
                  currentFilter === filter && styles.filterChipActive,
                ]}
                onPress={() => setCurrentFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterText,
                    currentFilter === filter && styles.filterTextActive,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Tasks List */}
        <View style={styles.tasksContainer}>
          {filteredTasks.length === 0 ? (
            <View style={styles.emptyState}>
              <Ionicons name="clipboard-outline" size={scaleFont(80)} color="#CBD5E1" />
              <Text style={styles.emptyTitle}>No hay tareas</Text>
              <Text style={styles.emptySubtitle}>
                {searchQuery || currentFilter !== 'Todas'
                  ? 'Intenta con otros términos de búsqueda'
                  : 'Agrega tu primera tarea para comenzar'}
              </Text>
            </View>
          ) : (
            filteredTasks.map((task) => (
              <Card key={task.id} style={styles.taskCard}>
                <Card.Content style={styles.taskContent}>
                  {/* Left Indicator */}
                  <View style={[styles.taskIndicator, { backgroundColor: task.color }]} />
                  
                  <View style={styles.taskInfo}>
                    <View style={styles.taskHeader}>
                      <View style={styles.taskTitleRow}>
                        <Text
                          style={[
                            styles.taskName,
                            task.status === 'Completada' && styles.taskNameCompleted,
                          ]}
                        >
                          {task.name}
                        </Text>
                        <Text style={styles.taskSubject}>{task.subject}</Text>
                      </View>
                      <View style={styles.taskPriority}>
                        <View style={styles.priorityDot} />
                        <Text style={styles.priorityLabel}>{task.priority}</Text>
                      </View>
                    </View>

                    <View style={styles.taskMeta}>
                      <View style={styles.dateContainer}>
                        <Ionicons name="calendar-outline" size={scaleFont(14)} color="#64748B" />
                        <Text style={styles.taskDate}>
                          {format(task.date, "d 'de' MMMM", { locale: es })} • {task.time}
                        </Text>
                      </View>

                      <View style={[styles.statusContainer, { backgroundColor: getStatusBg(task.status) }]}>
                        <Text style={[styles.statusText, { color: getStatusColor(task.status) }]}>
                          {task.status}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.taskActions}>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() =>
                          updateTask(task.id, {
                            status: task.status === 'Completada' ? 'Pendiente' : 'Completada',
                          })
                        }
                      >
                        <Ionicons
                          name={task.status === 'Completada' ? 'checkmark-circle' : 'checkmark-circle-outline'}
                          size={scaleFont(24)}
                          color={task.status === 'Completada' ? '#10B981' : '#CBD5E1'}
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => deleteTask(task.id)}
                      >
                        <Ionicons name="trash-outline" size={scaleFont(24)} color="#EF4444" />
                      </TouchableOpacity>
                    </View>
                  </View>
                </Card.Content>
              </Card>
            ))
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(24),
    paddingTop: scaleHeight(60),
    paddingBottom: scaleHeight(20),
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: scaleFont(28),
    fontWeight: '800',
    color: '#0F172A',
  },
  headerActions: {
    flexDirection: 'row',
    gap: scaleWidth(12),
  },
  headerIcon: {
    width: scaleWidth(40),
    height: scaleWidth(40),
    borderRadius: scaleWidth(12),
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: scaleHeight(100),
    alignItems: 'center',
  },
  searchContainer: {
    paddingHorizontal: scaleWidth(20),
    paddingVertical: scaleHeight(16),
    width: '100%',
    maxWidth: scaleWidth(600),
  },
  searchBar: {
    backgroundColor: '#FFFFFF',
    borderRadius: scaleWidth(16),
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(2) },
    shadowOpacity: 0.06,
    shadowRadius: scaleWidth(8),
  },
  searchInput: {
    fontSize: scaleFont(16),
  },
  filtersContainer: {
    marginBottom: scaleHeight(20),
    width: '100%',
    maxWidth: scaleWidth(600),
  },
  filtersScroll: {
    paddingHorizontal: scaleWidth(20),
    gap: scaleWidth(12),
  },
  filterChip: {
    paddingHorizontal: scaleWidth(16),
    paddingVertical: scaleHeight(10),
    backgroundColor: '#FFFFFF',
    borderRadius: scaleWidth(12),
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  filterChipActive: {
    backgroundColor: '#0F52BA',
    borderColor: '#0F52BA',
  },
  filterText: {
    fontSize: scaleFont(14),
    fontWeight: '600',
    color: '#64748B',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  tasksContainer: {
    paddingHorizontal: scaleWidth(20),
    width: '100%',
    maxWidth: scaleWidth(600),
  },
  taskCard: {
    width: '100%',
    marginBottom: scaleHeight(16),
    borderRadius: scaleWidth(20),
    backgroundColor: '#FFFFFF',
    elevation: 4,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: scaleHeight(4) },
    shadowOpacity: 0.08,
    shadowRadius: scaleWidth(12),
  },
  taskContent: {
    flexDirection: 'row',
    paddingVertical: scaleHeight(4),
  },
  taskIndicator: {
    width: scaleWidth(5),
    borderRadius: scaleWidth(2.5),
    marginRight: scaleWidth(16),
    marginVertical: scaleHeight(12),
  },
  taskInfo: {
    flex: 1,
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: scaleHeight(8),
  },
  taskTitleRow: {
    flex: 1,
    marginRight: scaleWidth(12),
  },
  taskName: {
    fontSize: scaleFont(18),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: scaleHeight(4),
  },
  taskNameCompleted: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
  },
  taskSubject: {
    fontSize: scaleFont(14),
    color: '#64748B',
  },
  taskPriority: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(4),
  },
  priorityDot: {
    width: scaleWidth(8),
    height: scaleWidth(8),
    borderRadius: scaleWidth(4),
    backgroundColor: '#0F52BA',
  },
  priorityLabel: {
    fontSize: scaleFont(12),
    fontWeight: '600',
    color: '#0F52BA',
  },
  taskMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: scaleHeight(12),
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: scaleWidth(6),
  },
  taskDate: {
    fontSize: scaleFont(13),
    color: '#64748B',
    fontWeight: '500',
  },
  statusContainer: {
    paddingHorizontal: scaleWidth(10),
    paddingVertical: scaleHeight(4),
    borderRadius: scaleWidth(8),
  },
  statusText: {
    fontSize: scaleFont(12),
    fontWeight: '700',
  },
  taskActions: {
    flexDirection: 'row',
    gap: scaleWidth(8),
    paddingTop: scaleHeight(8),
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  actionButton: {
    width: scaleWidth(40),
    height: scaleWidth(40),
    borderRadius: scaleWidth(10),
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: scaleHeight(80),
  },
  emptyTitle: {
    fontSize: scaleFont(20),
    fontWeight: '700',
    color: '#334155',
    marginTop: scaleHeight(20),
    marginBottom: scaleHeight(8),
  },
  emptySubtitle: {
    fontSize: scaleFont(14),
    color: '#94A3B8',
    textAlign: 'center',
    maxWidth: scaleWidth(280),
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
