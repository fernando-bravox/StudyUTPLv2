import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useResponsive } from '../utils/responsive';
import { useAppContext } from '../context/AppContext';

type SidebarProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onLogout: () => void;
};

const menuItems = [
  { id: 'Dashboard', label: 'Inicio', icon: 'home-outline' },
  { id: 'Tasks', label: 'Tareas', icon: 'checkmark-circle-outline' },
  { id: 'Calendar', label: 'Calendario', icon: 'calendar-outline' },
  { id: 'Stats', label: 'Estadísticas', icon: 'stats-chart-outline' },
  { id: 'Profile', label: 'Perfil', icon: 'person-outline' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  isOpen,
  onToggle,
  onClose,
  onLogout,
}) => {
  const { isDesktop, scaleWidth, scaleHeight, scaleFont, width } = useResponsive();
  const sidebarWidth = isDesktop ? scaleWidth(240) : scaleWidth(280);

  return (
    <>
      {!isDesktop && isOpen && (
        <TouchableOpacity 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.3)',
            zIndex: 999,
          }}
          onPress={onClose}
          activeOpacity={0.7}
        />
      )}
      <View style={{
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        backgroundColor: '#FAFAFA',
        zIndex: 1000,
        shadowColor: '#000000',
        shadowOffset: { width: scaleWidth(6), height: 0 },
        shadowOpacity: 0.15,
        shadowRadius: scaleWidth(30),
        elevation: 15,
        flexDirection: 'column',
        width: sidebarWidth,
        borderRightWidth: 3,
        borderRightColor: '#E0E0E0',
        borderTopRightRadius: isDesktop ? scaleWidth(0) : scaleWidth(20),
        borderBottomRightRadius: isDesktop ? scaleWidth(0) : scaleWidth(20),
        transform: [
          {
            translateX: isOpen ? 0 : -sidebarWidth,
          },
        ],
        transition: 'transform 0.3s ease-out',
      }}>
        <ScrollView 
          style={{ flex: 1, width: '100%' }}
          contentContainerStyle={{
            paddingTop: scaleHeight(16),
            paddingHorizontal: scaleWidth(14),
            paddingBottom: scaleHeight(16),
            flexGrow: 1,
          }}
          showsVerticalScrollIndicator={true}
        >
          <View style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            marginBottom: scaleHeight(12),
            paddingRight: scaleWidth(8),
          }}>
            {!isDesktop && (
              <TouchableOpacity onPress={onClose} style={{
                width: scaleWidth(38),
                height: scaleWidth(38),
                borderRadius: scaleWidth(12),
                backgroundColor: '#F5F0FA',
                justifyContent: 'center',
                alignItems: 'center',
              }} activeOpacity={0.7}>
                <Ionicons name="close" size={scaleFont(20)} color="#4A4A68" />
              </TouchableOpacity>
            )}
          </View>

          <View style={{
            gap: scaleHeight(2),
            flex: 1,
          }}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  {
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: scaleHeight(8),
                    paddingHorizontal: scaleWidth(10),
                    borderRadius: scaleWidth(12),
                    gap: scaleWidth(8),
                    borderWidth: 2,
                    borderColor: 'transparent',
                  },
                  activeTab === item.id && {
                    backgroundColor: '#9B7ED9',
                    borderColor: '#9B7ED9',
                    shadowColor: '#9B7ED9',
                    shadowOffset: { width: 0, height: scaleHeight(3) },
                    shadowOpacity: 0.2,
                    shadowRadius: scaleWidth(10),
                    elevation: 5,
                  },
                ]}
                onPress={() => {
                  onTabChange(item.id);
                  if (!isDesktop) onClose();
                }}
                activeOpacity={0.7}
              >
                <View style={[
                  {
                    width: scaleWidth(30),
                    height: scaleWidth(30),
                    borderRadius: scaleWidth(10),
                    backgroundColor: activeTab === item.id ? 'rgba(255,255,255,0.25)' : '#F5F0FA',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }
                ]}>
                  <Ionicons
                    name={item.icon as any}
                    size={scaleFont(18)}
                    color={activeTab === item.id ? '#FFFFFF' : '#8E8EA9'}
                  />
                </View>
                <Text style={[
                  {
                    fontSize: scaleFont(13),
                    fontWeight: '600',
                    color: '#8E8EA9',
                    letterSpacing: 0.2,
                  },
                  activeTab === item.id && {
                    color: '#FFFFFF',
                    fontWeight: '700',
                  },
                ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Botón de Cerrar Sesión */}
          <View style={{
            marginTop: scaleHeight(20),
            paddingTop: scaleHeight(16),
            borderTopWidth: 1,
            borderTopColor: '#E6D7F5',
          }}>
            <TouchableOpacity
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: scaleHeight(10),
                paddingHorizontal: scaleWidth(10),
                borderRadius: scaleWidth(12),
                gap: scaleWidth(8),
              }}
              onPress={() => {
                onLogout();
                if (!isDesktop) onClose();
              }}
              activeOpacity={0.7}
            >
              <View style={{
                width: scaleWidth(30),
                height: scaleWidth(30),
                borderRadius: scaleWidth(10),
                backgroundColor: '#F5F0FA',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <Ionicons name="log-out-outline" size={scaleFont(18)} color="#E53935" />
              </View>
              <Text style={{
                fontSize: scaleFont(13),
                fontWeight: '600',
                color: '#E53935',
                letterSpacing: 0.2,
              }}>
                Cerrar Sesión
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </>
  );
};
