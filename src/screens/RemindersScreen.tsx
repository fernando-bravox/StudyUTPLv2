import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card, Switch } from 'react-native-paper';
import { useAppContext } from '../context/AppContext';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export const RemindersScreen: React.FC = () => {
  const { reminders, toggleReminder } = useAppContext();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recordatorios</Text>
      </View>

      <ScrollView style={styles.remindersList} showsVerticalScrollIndicator={false}>
        {reminders.map(reminder => (
          <Card key={reminder.id} style={styles.reminderCard}>
            <Card.Content style={styles.reminderContent}>
              <View style={styles.reminderInfo}>
                <Text style={styles.reminderIcon}>🔔</Text>
                <View>
                  <Text style={styles.reminderMessage}>{reminder.message}</Text>
                  <Text style={styles.reminderDate}>{format(reminder.date, "dd/MM/yyyy", { locale: es })}</Text>
                </View>
              </View>
              <Switch
                value={reminder.active}
                onValueChange={() => toggleReminder(reminder.id)}
                color="#2196F3"
              />
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    padding: 24,
    backgroundColor: '#FFFFFF',
    paddingTop: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212121',
  },
  remindersList: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  reminderCard: {
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  reminderContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reminderInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  reminderIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  reminderMessage: {
    fontSize: 16,
    fontWeight: '500',
    color: '#212121',
    marginBottom: 4,
  },
  reminderDate: {
    fontSize: 14,
    color: '#757575',
  },
});
