import React from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useResponsive } from '../utils/responsive';
import { useAppContext } from '../context/AppContext';

type HeaderProps = {
  onMenuToggle: () => void;
  onNewTask: () => void;
};

export const Header: React.FC<HeaderProps> = ({ onMenuToggle, onNewTask }) => {
  const { user } = useAppContext();
  const { isDesktop, scaleWidth, scaleHeight, scaleFont } = useResponsive();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  const getFormattedDate = () => {
    const date = new Date();
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('es-ES', options);
  };

  const getUserInitials = () => {
    const name = user?.name || 'Estudiante';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <View style={{
      backgroundColor: '#FFFFFF',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: isDesktop ? scaleWidth(40) : scaleWidth(20),
      paddingTop: scaleHeight(16),
      paddingBottom: scaleHeight(16),
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: scaleHeight(8) },
      shadowOpacity: 0.12,
      shadowRadius: scaleWidth(24),
      elevation: 16,
      borderBottomWidth: 0,
    }}>
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: scaleWidth(20),
        flex: 1,
      }}>
        <TouchableOpacity 
          style={{
            width: scaleWidth(44),
            height: scaleWidth(44),
            borderRadius: scaleWidth(14),
            backgroundColor: '#F5F0FA',
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: '#9B7ED9',
            shadowOffset: { width: 0, height: scaleHeight(3) },
            shadowOpacity: 0.1,
            shadowRadius: scaleWidth(8),
            elevation: 3,
            borderWidth: 2,
            borderColor: '#E6D7F5',
          }}
          onPress={onMenuToggle}>
          <Ionicons name="menu" size={scaleFont(22)} color="#9B7ED9" />
        </TouchableOpacity>

        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: scaleWidth(10),
        }}>
          <View style={{
            width: scaleWidth(36),
            height: scaleWidth(36),
            borderRadius: scaleWidth(12),
            backgroundColor: '#9B7ED9',
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: '#9B7ED9',
            shadowOffset: { width: 0, height: scaleHeight(2) },
            shadowOpacity: 0.12,
            shadowRadius: scaleWidth(8),
            elevation: 4,
          }}>
            <Ionicons name="book" size={scaleFont(20)} color="#FFFFFF" />
          </View>
          <Text style={{
            fontSize: scaleFont(16),
            fontWeight: '800',
            color: '#4A4A68',
            letterSpacing: 0.3,
          }}>StudyUTPL</Text>
        </View>
        
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: scaleWidth(12) }}>
            <Text style={{
              fontSize: scaleFont(12),
              color: '#9B7ED9',
              fontWeight: '600',
              letterSpacing: 0.4,
            }}>{getGreeting()}</Text>
            <View style={{
              width: scaleWidth(4),
              height: scaleWidth(4),
              borderRadius: scaleWidth(2),
              backgroundColor: '#9B7ED9',
              opacity: 0.5,
            }} />
            <Text style={{
              fontSize: scaleFont(11),
              color: '#8E8EA9',
              fontWeight: '500',
            }}>{getFormattedDate()}</Text>
          </View>
          <Text style={{
            fontSize: scaleFont(18),
            fontWeight: '800',
            color: '#4A4A68',
            letterSpacing: -0.3,
            marginTop: scaleHeight(3),
          }}>{user?.name || 'Estudiante'}</Text>
        </View>

        {isDesktop && (
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: scaleWidth(16),
            paddingHorizontal: scaleWidth(16),
            paddingVertical: scaleHeight(10),
            width: scaleWidth(280),
            borderWidth: 2,
            borderColor: '#E6D7F5',
            shadowColor: '#9B7ED9',
            shadowOffset: { width: 0, height: scaleHeight(2) },
            shadowOpacity: 0.06,
            shadowRadius: scaleWidth(6),
            elevation: 2,
          }}>
            <Ionicons name="search-outline" size={scaleFont(18)} color="#8E8EA9" />
            <TextInput
              placeholder="Buscar tareas, eventos..."
              placeholderTextColor="#8E8EA9"
              style={{
                marginLeft: scaleWidth(10),
                fontSize: scaleFont(13),
                color: '#4A4A68',
                flex: 1,
                fontWeight: '500',
              }}
            />
          </View>
        )}
      </View>

      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: scaleWidth(16),
      }}>
        <TouchableOpacity style={{
          width: scaleWidth(44),
          height: scaleWidth(44),
          borderRadius: scaleWidth(14),
          backgroundColor: '#FFFFFF',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          shadowColor: '#9B7ED9',
          shadowOffset: { width: 0, height: scaleHeight(3) },
          shadowOpacity: 0.12,
          shadowRadius: scaleWidth(10),
          elevation: 4,
          borderWidth: 2,
          borderColor: '#E6D7F5',
        }}>
          <Ionicons name="notifications-outline" size={scaleFont(22)} color="#9B7ED9" />
          <View style={{
            position: 'absolute',
            top: scaleHeight(8),
            right: scaleWidth(10),
            width: scaleWidth(10),
            height: scaleWidth(10),
            backgroundColor: '#F56565',
            borderRadius: scaleWidth(5),
            borderWidth: 2,
            borderColor: '#FFFFFF',
            shadowColor: '#F56565',
            shadowOffset: { width: 0, height: scaleHeight(1.5) },
            shadowOpacity: 0.25,
            shadowRadius: scaleWidth(3),
            elevation: 3,
          }} />
        </TouchableOpacity>

        <TouchableOpacity style={{
          backgroundColor: '#9B7ED9',
          borderRadius: scaleWidth(16),
          paddingVertical: scaleHeight(10),
          paddingHorizontal: scaleWidth(20),
          flexDirection: 'row',
          alignItems: 'center',
          gap: scaleWidth(10),
          shadowColor: '#9B7ED9',
          shadowOffset: { width: 0, height: scaleHeight(6) },
          shadowOpacity: 0.3,
          shadowRadius: scaleWidth(18),
          elevation: 8,
        }} onPress={onNewTask}>
          <View style={{
            width: scaleWidth(26),
            height: scaleWidth(26),
            borderRadius: scaleWidth(10),
            backgroundColor: 'rgba(255,255,255,0.25)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <Ionicons name="add" size={scaleFont(16)} color="#FFFFFF" />
          </View>
          <Text style={{
            color: '#FFFFFF',
            fontWeight: '700',
            fontSize: scaleFont(14),
            letterSpacing: 0.2,
          }}>Nueva Tarea</Text>
        </TouchableOpacity>

        <TouchableOpacity style={{
          width: scaleWidth(44),
          height: scaleWidth(44),
          borderRadius: scaleWidth(14),
          backgroundColor: '#9B7ED9',
          justifyContent: 'center',
          alignItems: 'center',
          shadowColor: '#9B7ED9',
          shadowOffset: { width: 0, height: scaleHeight(4) },
          shadowOpacity: 0.2,
          shadowRadius: scaleWidth(12),
          elevation: 6,
          borderWidth: 2,
          borderColor: '#FFFFFF',
        }}>
          <Text style={{
            color: '#FFFFFF',
            fontSize: scaleFont(15),
            fontWeight: '800',
            letterSpacing: 0.4,
          }}>{getUserInitials()}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
