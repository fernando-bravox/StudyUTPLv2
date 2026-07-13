import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { Card } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useAppContext } from '../context/AppContext';
import { scaleWidth, scaleHeight, scaleFont, SCREEN_WIDTH } from '../utils/responsive';

type ProfileScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Main'>;

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<ProfileScreenNavigationProp>();
  const { user, logout } = useAppContext();

  const handleLogout = () => {
    logout();
    navigation.replace('Login');
  };

  const menuItems = [
    { icon: 'person-outline', label: 'Editar perfil', color: '#0F52BA', onPress: () => {} },
    { icon: 'lock-closed-outline', label: 'Cambiar contraseña', color: '#10B981', onPress: () => {} },
    { icon: 'settings-outline', label: 'Configuración', color: '#8B5CF6', onPress: () => {} },
    { icon: 'notifications-outline', label: 'Notificaciones', color: '#F59E0B', onPress: () => {} },
    { icon: 'help-circle-outline', label: 'Ayuda', color: '#EC4899', onPress: () => {} },
    { icon: 'information-circle-outline', label: 'Acerca de', color: '#0F172A', onPress: () => {} },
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
          <Text style={styles.title}>Mi perfil</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCardContainer}>
          <Card style={styles.profileCard}>
            <Card.Content style={styles.profileContent}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {user?.name?.charAt(0)?.toUpperCase() || 'E'}
                </Text>
              </View>
              <Text style={styles.name}>{user?.name || 'Estudiante UTPL'}</Text>
              <Text style={styles.email}>{user?.email || 'estudiante@utpl.edu.ec'}</Text>
              
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Ionicons name="school-outline" size={scaleFont(20)} color="#0F52BA" />
                  <View style={styles.infoText}>
                    <Text style={styles.infoLabel}>Carrera</Text>
                    <Text style={styles.infoValue}>{user?.career || 'Ingeniería en Sistemas'}</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Ionicons name="calendar-outline" size={scaleFont(20)} color="#0F52BA" />
                  <View style={styles.infoText}>
                    <Text style={styles.infoLabel}>Semestre</Text>
                    <Text style={styles.infoValue}>{user?.semester || '6to Semestre'}</Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.infoRow}>
                <View style={styles.infoItem}>
                  <Ionicons name="business-outline" size={scaleFont(20)} color="#0F52BA" />
                  <View style={styles.infoText}>
                    <Text style={styles.infoLabel}>Universidad</Text>
                    <Text style={styles.infoValue}>UTPL</Text>
                  </View>
                </View>
              </View>
            </Card.Content>
          </Card>
        </View>

        {/* Menu Items */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View style={[styles.menuIcon, { backgroundColor: `${item.color}15` }]}>
                <Ionicons name={item.icon as any} size={scaleFont(22)} color={item.color} />
              </View>
              <Text style={styles.menuItemLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={scaleFont(20)} color="#CBD5E1" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.7}>
          <Ionicons name="log-out-outline" size={scaleFont(22)} color="#EF4444" />
          <Text style={styles.logoutButtonText}>Cerrar sesión</Text>
        </TouchableOpacity>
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
    paddingBottom: scaleHeight(60),
    paddingHorizontal: scaleWidth(24),
    borderBottomLeftRadius: scaleWidth(32),
    borderBottomRightRadius: scaleWidth(32),
  },
  title: {
    fontSize: scaleFont(28),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  profileCardContainer: {
    width: '100%',
    maxWidth: scaleWidth(560),
    paddingHorizontal: scaleWidth(20),
    marginTop: -scaleHeight(40),
  },
  profileCard: {
    borderRadius: scaleWidth(24),
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(4) },
    shadowOpacity: 0.08,
    shadowRadius: scaleWidth(16),
    elevation: 4,
  },
  profileContent: {
    alignItems: 'center',
    paddingVertical: scaleHeight(24),
    paddingHorizontal: scaleWidth(20),
  },
  avatar: {
    width: scaleWidth(100),
    height: scaleWidth(100),
    backgroundColor: '#0F52BA',
    borderRadius: scaleWidth(50),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scaleHeight(16),
    shadowColor: '#0F52BA',
    shadowOffset: { width: 0, height: scaleHeight(4) },
    shadowOpacity: 0.3,
    shadowRadius: scaleWidth(12),
    elevation: 8,
  },
  avatarText: {
    fontSize: scaleFont(40),
    fontWeight: '800',
    color: '#FFFFFF',
  },
  name: {
    fontSize: scaleFont(22),
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: scaleHeight(4),
  },
  email: {
    fontSize: scaleFont(15),
    color: '#64748B',
    marginBottom: scaleHeight(24),
  },
  infoRow: {
    width: '100%',
    marginBottom: scaleHeight(16),
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: scaleWidth(16),
    borderRadius: scaleWidth(16),
  },
  infoText: {
    marginLeft: scaleWidth(12),
    flex: 1,
  },
  infoLabel: {
    fontSize: scaleFont(12),
    color: '#94A3B8',
    fontWeight: '600',
    marginBottom: scaleHeight(2),
  },
  infoValue: {
    fontSize: scaleFont(15),
    color: '#0F172A',
    fontWeight: '700',
  },
  menuContainer: {
    width: '100%',
    maxWidth: scaleWidth(560),
    backgroundColor: '#FFFFFF',
    marginHorizontal: scaleWidth(20),
    marginTop: scaleHeight(20),
    borderRadius: scaleWidth(20),
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(2) },
    shadowOpacity: 0.06,
    shadowRadius: scaleWidth(8),
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: scaleHeight(16),
    paddingHorizontal: scaleWidth(20),
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  menuIcon: {
    width: scaleWidth(44),
    height: scaleWidth(44),
    borderRadius: scaleWidth(12),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: scaleWidth(16),
  },
  menuItemLabel: {
    flex: 1,
    fontSize: scaleFont(15),
    fontWeight: '600',
    color: '#0F172A',
  },
  logoutButton: {
    width: '100%',
    maxWidth: scaleWidth(560),
    marginHorizontal: scaleWidth(20),
    marginTop: scaleHeight(20),
    backgroundColor: '#FEE2E2',
    paddingVertical: scaleHeight(16),
    borderRadius: scaleWidth(16),
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: scaleWidth(8),
  },
  logoutButtonText: {
    fontSize: scaleFont(16),
    fontWeight: '700',
    color: '#EF4444',
  },
});
