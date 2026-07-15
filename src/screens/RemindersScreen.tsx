import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Card } from 'react-native-paper';
import { useAppContext } from '../context/AppContext';
import { useResponsive } from '../utils/responsive';

export const RemindersScreen: React.FC = () => {
  const { reminders } = useAppContext();
  const { scaleWidth, scaleHeight, scaleFont } = useResponsive();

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
          paddingBottom: scaleHeight(40),
        }}
      >
        {reminders.length === 0 ? (
          <View style={{
            alignItems: 'center',
            paddingVertical: scaleHeight(48),
          }}>
            <Text style={{
              fontSize: scaleFont(16),
              color: '#8E8EA9',
            }}>No hay recordatorios</Text>
          </View>
        ) : (
          reminders.map(reminder => (
            <Card key={reminder.id} style={{
              marginBottom: scaleHeight(12),
              borderRadius: scaleWidth(20),
              backgroundColor: '#FFFFFF',
              shadowColor: '#9B7ED9',
              shadowOffset: { width: 0, height: scaleHeight(2) },
              shadowOpacity: 0.06,
              shadowRadius: scaleWidth(8),
              elevation: 2,
            }}>
              <Card.Content style={{
                paddingVertical: scaleHeight(4),
              }}>
                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: scaleHeight(4),
                }}>
                  <Text style={{
                    fontSize: scaleFont(18),
                    fontWeight: '700',
                    color: '#4A4A68',
                    flex: 1,
                    paddingRight: scaleWidth(8),
                  }}>{reminder.message}</Text>
                </View>
                <Text style={{
                  fontSize: scaleFont(14),
                  color: '#8E8EA9',
                }}>
                  {reminder.date.toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </Text>
              </Card.Content>
            </Card>
          ))
        )}
      </ScrollView>
    </View>
  );
};
