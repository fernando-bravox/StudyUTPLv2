import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View, StatusBar } from 'react-native';
import { AppProvider, useAppContext } from './src/context/AppContext';
import { SplashScreen } from './src/screens/SplashScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { TasksScreen } from './src/screens/TasksScreen';
import { NewTaskScreen } from './src/screens/NewTaskScreen';
import { CalendarScreen } from './src/screens/CalendarScreen';
import { StatsScreen } from './src/screens/StatsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { Sidebar } from './src/components/Sidebar';
import { Header } from './src/components/Header';
import { Footer } from './src/components/Footer';
import { ReminderFAB } from './src/components/ReminderFAB';
import { useResponsive } from './src/utils/responsive';

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  Main: undefined;
  NewTask: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Tasks: undefined;
  Calendar: undefined;
  Stats: undefined;
  Profile: undefined;
  NewTask: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const MainLayout: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState<string>('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const { isDesktop, scaleWidth, scaleHeight } = useResponsive();
  const { logout } = useAppContext();
  const sidebarWidth = isDesktop ? scaleWidth(240) : scaleWidth(280);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [isDesktop]);

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'Dashboard':
        return <DashboardScreen />;
      case 'Tasks':
        return <TasksScreen />;
      case 'Calendar':
        return <CalendarScreen />;
      case 'Stats':
        return <StatsScreen />;
      case 'Profile':
        return <ProfileScreen />;
      default:
        return <DashboardScreen />;
    }
  };

  const handleNewTask = () => {
    navigation.navigate('NewTask');
  };

  const handleLogout = () => {
    logout();
    navigation.replace('Login');
  };

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#EDE7F6',
      flexDirection: 'column',
      height: '100%',
      width: '100%',
      padding: isDesktop ? scaleWidth(24) : scaleWidth(12),
    }}>
      <StatusBar barStyle="dark-content" backgroundColor="#EDE7F6" />
      
      {/* Contenedor Principal con Bordes Redondeados */}
      <View style={{
        flex: 1,
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: isDesktop ? scaleWidth(24) : scaleWidth(16),
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: scaleHeight(8) },
        shadowOpacity: 0.12,
        shadowRadius: scaleWidth(32),
        elevation: 12,
        overflow: 'hidden',
      }}>
        {/* Header - Fijo arriba */}
        <Header
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
          onNewTask={handleNewTask}
        />
        
        {/* Contenedor de Contenido */}
        <View style={{
          flex: 1,
          flexDirection: 'row',
          width: '100%',
          overflow: 'hidden',
        }}>
          {/* Sidebar */}
          <Sidebar
            activeTab={activeTab}
            onTabChange={setActiveTab}
            isOpen={isSidebarOpen}
            onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
            onClose={() => setIsSidebarOpen(false)}
            onLogout={handleLogout}
          />
          
          {/* Área de Contenido Principal */}
          <View style={{
            flex: 1,
            flexDirection: 'column',
            backgroundColor: '#F5F0FA',
            overflow: 'scroll',
          }}>
            {/* Padding interno del contenido */}
            <View style={{
              paddingTop: scaleHeight(20),
              paddingBottom: scaleHeight(20),
              paddingHorizontal: scaleWidth(24),
              width: '100%',
              justifyContent: 'center',
              alignItems: 'center',
              paddingLeft: isSidebarOpen ? sidebarWidth + scaleWidth(24) : scaleWidth(24),
              transition: 'padding-left 0.3s ease-out',
            }}>
              {/* Contenedor centrado del contenido */}
              <View style={{
                maxWidth: scaleWidth(1000),
                width: '100%',
              }}>
                {renderActiveScreen()}
              </View>
            </View>
          </View>
        </View>
        
        {/* Footer - Fijo abajo */}
        <Footer />
      </View>

      {/* FAB de recordatorio */}
      <ReminderFAB />
    </View>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider>
        <AppProvider>
          <NavigationContainer>
            <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Splash" component={SplashScreen} />
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Register" component={RegisterScreen} />
              <Stack.Screen name="Main" component={MainLayout} />
              <Stack.Screen name="NewTask" component={NewTaskScreen} />
            </Stack.Navigator>
          </NavigationContainer>
        </AppProvider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
