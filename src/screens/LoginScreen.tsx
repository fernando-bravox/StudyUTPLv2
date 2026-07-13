import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, StatusBar } from 'react-native';
import { TextInput, Button, ActivityIndicator } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useAppContext } from '../context/AppContext';
import { scaleWidth, scaleHeight, scaleFont, SCREEN_WIDTH } from '../utils/responsive';

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { login } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [secureText, setSecureText] = useState(true);

  const handleLogin = async () => {
    if (!email || !password) {
      return;
    }
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      navigation.replace('Main');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor="#0F52BA" />
      
      {/* Header con diseño moderno */}
      <View style={styles.headerContainer}>
        <View style={styles.decorationCircle1} />
        <View style={styles.decorationCircle2} />
        
        <View style={styles.logoContainer}>
          <View style={styles.logoBackground}>
            <Text style={styles.logoIcon}>📚</Text>
          </View>
          <Text style={styles.appTitle}>StudyUTPL</Text>
          <Text style={styles.appSubtitle}>Bienvenido de nuevo</Text>
        </View>
      </View>

      {/* Formulario */}
      <View style={styles.formContainer}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.form}>
            <Text style={styles.formTitle}>Iniciar sesión</Text>
            <Text style={styles.formSubtitle}>Ingresa tus credenciales</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Correo electrónico</Text>
              <TextInput
                placeholder="ejemplo@utpl.edu.ec"
                value={email}
                onChangeText={setEmail}
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
                outlineStyle={styles.inputOutline}
                theme={{ 
                  colors: { 
                    primary: '#0F52BA',
                    onSurfaceVariant: '#64748B',
                    outline: '#E2E8F0',
                  } 
                }}
                left={<TextInput.Icon icon="email" color="#64748B" />}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Contraseña</Text>
              <TextInput
                placeholder="••••••••"
                value={password}
                onChangeText={setPassword}
                mode="outlined"
                secureTextEntry={secureText}
                style={styles.input}
                outlineStyle={styles.inputOutline}
                theme={{ 
                  colors: { 
                    primary: '#0F52BA',
                    onSurfaceVariant: '#64748B',
                    outline: '#E2E8F0',
                  } 
                }}
                left={<TextInput.Icon icon="lock" color="#64748B" />}
                right={
                  <TextInput.Icon
                    icon={secureText ? 'eye' : 'eye-off'}
                    onPress={() => setSecureText(!secureText)}
                    color="#64748B"
                  />
                }
              />
            </View>

            <TouchableOpacity style={styles.forgotContainer}>
              <Text style={styles.forgotPassword}>¿Olvidaste tu contraseña?</Text>
            </TouchableOpacity>
            
            <Button
              mode="contained"
              onPress={handleLogin}
              disabled={loading}
              style={styles.loginButton}
              contentStyle={styles.loginButtonContent}
              buttonColor="#0F52BA"
              labelStyle={styles.loginButtonLabel}
            >
              {loading ? <ActivityIndicator color="#FFF" /> : 'Iniciar sesión'}
            </Button>

            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>o</Text>
              <View style={styles.dividerLine} />
            </View>

            <Button
              mode="outlined"
              onPress={() => navigation.replace('Main')}
              style={styles.guestButton}
              contentStyle={styles.guestButtonContent}
              textColor="#0F52BA"
              theme={{ colors: { outline: '#CBD5E1' } }}
            >
              Continuar como invitado
            </Button>

            <View style={styles.registerContainer}>
              <Text style={styles.registerText}>¿No tienes una cuenta? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={styles.registerLink}>Regístrate</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
  },
  headerContainer: {
    width: '100%',
    maxWidth: scaleWidth(600),
    height: scaleHeight(280),
    backgroundColor: '#0F52BA',
    borderBottomLeftRadius: scaleWidth(40),
    borderBottomRightRadius: scaleWidth(40),
    justifyContent: 'flex-end',
    paddingBottom: scaleHeight(40),
    position: 'relative',
    overflow: 'hidden',
  },
  decorationCircle1: {
    position: 'absolute',
    width: scaleWidth(300),
    height: scaleWidth(300),
    borderRadius: scaleWidth(150),
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    top: -scaleHeight(120),
    right: -scaleWidth(80),
  },
  decorationCircle2: {
    position: 'absolute',
    width: scaleWidth(200),
    height: scaleWidth(200),
    borderRadius: scaleWidth(100),
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    bottom: -scaleHeight(60),
    left: -scaleWidth(40),
  },
  logoContainer: {
    alignItems: 'center',
    zIndex: 1,
  },
  logoBackground: {
    width: scaleWidth(80),
    height: scaleWidth(80),
    backgroundColor: '#FFFFFF',
    borderRadius: scaleWidth(24),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: scaleHeight(16),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(4) },
    shadowOpacity: 0.15,
    shadowRadius: scaleWidth(12),
    elevation: 8,
  },
  logoIcon: {
    fontSize: scaleFont(40),
  },
  appTitle: {
    fontSize: scaleFont(28),
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: scaleHeight(4),
  },
  appSubtitle: {
    fontSize: scaleFont(16),
    color: 'rgba(255, 255, 255, 0.85)',
    fontWeight: '500',
  },
  formContainer: {
    flex: 1,
    marginTop: -scaleHeight(30),
    width: '100%',
    maxWidth: scaleWidth(600),
  },
  scrollContent: {
    flexGrow: 1,
    paddingTop: scaleHeight(10),
    alignItems: 'center',
  },
  form: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    maxWidth: scaleWidth(520),
    borderRadius: scaleWidth(24),
    padding: scaleWidth(28),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: scaleHeight(4) },
    shadowOpacity: 0.08,
    shadowRadius: scaleWidth(20),
    elevation: 5,
  },
  formTitle: {
    fontSize: scaleFont(24),
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: scaleHeight(6),
  },
  formSubtitle: {
    fontSize: scaleFont(15),
    color: '#64748B',
    marginBottom: scaleHeight(28),
  },
  inputContainer: {
    marginBottom: scaleHeight(20),
  },
  inputLabel: {
    fontSize: scaleFont(14),
    fontWeight: '600',
    color: '#334155',
    marginBottom: scaleHeight(8),
    marginLeft: scaleWidth(4),
  },
  input: {
    backgroundColor: '#F8FAFC',
    fontSize: scaleFont(16),
  },
  inputOutline: {
    borderRadius: scaleWidth(14),
    borderWidth: 1.5,
  },
  forgotContainer: {
    alignSelf: 'flex-end',
    marginBottom: scaleHeight(24),
  },
  forgotPassword: {
    fontSize: scaleFont(14),
    color: '#0F52BA',
    fontWeight: '600',
  },
  loginButton: {
    borderRadius: scaleWidth(16),
    elevation: 4,
    shadowColor: '#0F52BA',
    shadowOffset: { width: 0, height: scaleHeight(4) },
    shadowOpacity: 0.3,
    shadowRadius: scaleWidth(8),
  },
  loginButtonContent: {
    paddingVertical: scaleHeight(8),
  },
  loginButtonLabel: {
    fontSize: scaleFont(16),
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: scaleHeight(24),
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    marginHorizontal: scaleWidth(16),
    fontSize: scaleFont(14),
    color: '#94A3B8',
    fontWeight: '500',
  },
  guestButton: {
    borderRadius: scaleWidth(16),
    borderWidth: 1.5,
  },
  guestButtonContent: {
    paddingVertical: scaleHeight(8),
  },
  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: scaleHeight(24),
  },
  registerText: {
    fontSize: scaleFont(15),
    color: '#64748B',
  },
  registerLink: {
    fontSize: scaleFont(15),
    color: '#0F52BA',
    fontWeight: '700',
  },
});
