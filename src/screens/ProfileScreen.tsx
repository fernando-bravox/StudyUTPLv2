import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Card } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useAppContext } from '../context/AppContext';
import { useResponsive } from '../utils/responsive';

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList, 'Main'>>();
  const { user, logout } = useAppContext();
  const { scaleWidth, scaleHeight, scaleFont } = useResponsive();

  const handleLogout = () => {
    logout();
    navigation.replace('Login');
  };

  const menuItems = [
    { icon: 'person-outline', label: 'Editar perfil', color: '#9B7ED9', onPress: () => {} },
    { icon: 'lock-closed-outline', label: 'Cambiar contraseña', color: '#A8E6CF', onPress: () => {} },
    { icon: 'settings-outline', label: 'Configuración', color: '#F5C8D5', onPress: () => {} },
    { icon: 'notifications-outline', label: 'Notificaciones', color: '#FFF1C1', onPress: () => {} },
    { icon: 'help-circle-outline', label: 'Ayuda', color: '#CBB2E6', onPress: () => {} },
    { icon: 'information-circle-outline', label: 'Acerca de', color: '#E6D7F5', onPress: () => {} },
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
          paddingBottom: scaleHeight(40),
        }}
      >
        {/* Profile Card */}
        <View style={{
          width: '100%',
          marginBottom: scaleHeight(20),
        }}>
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
              alignItems: 'center',
              paddingVertical: scaleHeight(28),
              paddingHorizontal: scaleWidth(20),
            }}>
              <View style={{
                width: scaleWidth(100),
                height: scaleWidth(100),
                backgroundColor: '#9B7ED9',
                borderRadius: scaleWidth(50),
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: scaleHeight(16),
                shadowColor: '#9B7ED9',
                shadowOffset: { width: 0, height: scaleHeight(4) },
                shadowOpacity: 0.3,
                shadowRadius: scaleWidth(12),
                elevation: 8,
              }}>
                <Text style={{
                  fontSize: scaleFont(40),
                  fontWeight: '800',
                  color: '#FFFFFF',
                }}>
                  {user?.name?.charAt(0)?.toUpperCase() || 'E'}
                </Text>
              </View>
              <Text style={{
                fontSize: scaleFont(22),
                fontWeight: '800',
                color: '#4A4A68',
                marginBottom: scaleHeight(4),
              }}>{user?.name || 'Estudiante UTPL'}</Text>
              <Text style={{
                fontSize: scaleFont(15),
                color: '#8E8EA9',
                marginBottom: scaleHeight(24),
              }}>{user?.email || 'estudiante@utpl.edu.ec'}</Text>
              
              <View style={{
                width: '100%',
                marginBottom: scaleHeight(16),
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: '#F5F0FA',
                  padding: scaleWidth(16),
                  borderRadius: scaleWidth(16),
                }}>
                  <Ionicons name="school-outline" size={scaleFont(20)} color="#9B7ED9" />
                  <View style={{
                    marginLeft: scaleWidth(12),
                    flex: 1,
                  }}>
                    <Text style={{
                      fontSize: scaleFont(12),
                      color: '#8E8EA9',
                      fontWeight: '600',
                      marginBottom: scaleHeight(2),
                    }}>Carrera</Text>
                    <Text style={{
                      fontSize: scaleFont(15),
                      color: '#4A4A68',
                      fontWeight: '700',
                    }}>{user?.career || 'Ingeniería en Sistemas'}</Text>
                  </View>
                </View>
              </View>
              
              <View style={{
                width: '100%',
                marginBottom: scaleHeight(16),
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: '#F5F0FA',
                  padding: scaleWidth(16),
                  borderRadius: scaleWidth(16),
                }}>
                  <Ionicons name="calendar-outline" size={scaleFont(20)} color="#9B7ED9" />
                  <View style={{
                    marginLeft: scaleWidth(12),
                    flex: 1,
                  }}>
                    <Text style={{
                      fontSize: scaleFont(12),
                      color: '#8E8EA9',
                      fontWeight: '600',
                      marginBottom: scaleHeight(2),
                    }}>Semestre</Text>
                    <Text style={{
                      fontSize: scaleFont(15),
                      color: '#4A4A68',
                      fontWeight: '700',
                    }}>{user?.semester || '6to Semestre'}</Text>
                  </View>
                </View>
              </View>
              
              <View style={{
                width: '100%',
              }}>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: '#F5F0FA',
                  padding: scaleWidth(16),
                  borderRadius: scaleWidth(16),
                }}>
                  <Ionicons name="business-outline" size={scaleFont(20)} color="#9B7ED9" />
                  <View style={{
                    marginLeft: scaleWidth(12),
                    flex: 1,
                  }}>
                    <Text style={{
                      fontSize: scaleFont(12),
                      color: '#8E8EA9',
                      fontWeight: '600',
                      marginBottom: scaleHeight(2),
                    }}>Universidad</Text>
                    <Text style={{
                      fontSize: scaleFont(15),
                      color: '#4A4A68',
                      fontWeight: '700',
                    }}>UTPL</Text>
                  </View>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Menu Items */}
        <View style={{
          width: '100%',
          backgroundColor: '#FFFFFF',
          borderRadius: scaleWidth(20),
          overflow: 'hidden',
          shadowColor: '#9B7ED9',
          shadowOffset: { width: 0, height: scaleHeight(2) },
          shadowOpacity: 0.06,
          shadowRadius: scaleWidth(8),
          elevation: 2,
          marginBottom: scaleHeight(20),
        }}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: scaleHeight(16),
                paddingHorizontal: scaleWidth(20),
                borderBottomWidth: 1,
                borderBottomColor: '#E6D7F5',
              }}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View style={[{
                width: scaleWidth(44),
                height: scaleWidth(44),
                borderRadius: scaleWidth(12),
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: scaleWidth(16),
              }, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon as any} size={scaleFont(22)} color="#4A4A68" />
              </View>
              <Text style={{
                flex: 1,
                fontSize: scaleFont(15),
                fontWeight: '600',
                color: '#4A4A68',
              }}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={scaleFont(20)} color="#C4B8D8" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={{
          width: '100%',
          backgroundColor: '#FFE6E6',
          paddingVertical: scaleHeight(16),
          borderRadius: scaleWidth(16),
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          gap: scaleWidth(8),
        }} onPress={handleLogout} activeOpacity={0.7}>
          <Ionicons name="log-out-outline" size={scaleFont(22)} color="#CC3333" />
          <Text style={{
            fontSize: scaleFont(16),
            fontWeight: '700',
            color: '#CC3333',
          }}>Cerrar sesión</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};
