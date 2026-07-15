import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useResponsive } from '../utils/responsive';

export const ReminderFAB: React.FC = () => {
  const { scaleWidth, scaleHeight, scaleFont } = useResponsive();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={styles.container}>
      {isOpen && (
        <TouchableOpacity
          style={[
            styles.overlay,
            {
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            },
          ]}
          activeOpacity={1}
          onPress={() => setIsOpen(false)}
        />
      )}

      {isOpen && (
        <View
          style={[
            styles.messageBox,
            {
              bottom: scaleHeight(80),
              right: scaleWidth(20),
              padding: scaleWidth(20),
              borderRadius: scaleWidth(16),
            },
          ]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: scaleWidth(12) }}>
            <View
              style={[
                styles.iconContainer,
                {
                  width: scaleWidth(40),
                  height: scaleWidth(40),
                  borderRadius: scaleWidth(12),
                },
              ]}
            >
              <Ionicons name="bulb-outline" size={scaleFont(22)} color="#9B7ED9" />
            </View>
            <Text
              style={[
                styles.messageText,
                {
                  fontSize: scaleFont(14),
                  lineHeight: scaleHeight(22),
                },
              ]}
            >
              Recuerda tomar descansos cada 50 minutos para mejorar tu productividad.
            </Text>
          </View>
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.fab,
          {
            width: scaleWidth(56),
            height: scaleWidth(56),
            borderRadius: scaleWidth(28),
            bottom: scaleHeight(10),
            right: scaleWidth(20),
          },
        ]}
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.8}
      >
        <Ionicons name={isOpen ? "close" : "bulb-outline"} size={scaleFont(28)} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    zIndex: 999,
  },
  overlay: {
    position: 'absolute',
    backgroundColor: 'transparent',
  },
  messageBox: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 2,
    borderColor: '#F0E7FA',
    maxWidth: 300,
  },
  iconContainer: {
    backgroundColor: '#F5F0FA',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  messageText: {
    color: '#4A4A68',
    fontWeight: '600',
    flex: 1,
  },
  fab: {
    position: 'absolute',
    backgroundColor: '#9B7ED9',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#9B7ED9',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 15,
  },
});
