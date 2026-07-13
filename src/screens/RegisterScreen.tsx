import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, StatusBar } from 'react-native';
import { TextInput, Button, ActivityIndicator } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useAppContext } from '../context/AppContext';
import { scaleWidth, scaleHeight, scaleFont, SCREEN_WIDTH } from '../utils/responsive';

type RegisterScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Register'>;

export const RegisterScreen: React.FC = () => {
  const navigation = useNavigation<RegisterScreenNavigationProp>();
  const { register } = useAppContext();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [career, setCareer] = useState('');
  const [semester, setSemester] = useState('');
  const [loading, setLoading] = useState(false);
  const [secureText, setSecureText] = useState(true);
  const [secureTextConfirm, setSecureTextConfirm] = useState(true);

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword || !career || !semester) {
      return;
    }
    if (password !== confirmPassword) {
      return;
    }
    setLoading(true);
    const success = await register({
      name,
      email,
      career,
      semester,
      password,
    });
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
      
      {/* Header with modern design */}
      <View style={styles.headerContainer}>
        <View style={styles.decorationCircle1} />
        <View style={styles.decorationCircle2} />
        
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={scaleFont(24)} color="#FFFFFF" />
        </TouchableOpacity>
        
        <View style={styles.logoContainer}>
          <View style={styles.logoBackground}>
            <Text style={styles.logoIcon}>📚</Text>
          </View>
          <Text style={styles.appTitle}>StudyUTPL</Text>
          <Text style={styles.appSubtitle}>Crea tu cuenta</Text>
        </View>
      </View>

      {/* Form */}
      <View style={styles.formContainer}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          <View style={styles.form}>
            <Text style={styles.formTitle}>Crear Cuenta</Text>
            <Text style={styles.formSubtitle}>Únete a la comunidad</Text>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Nombre completo</Text>
              <TextInput
                placeholder="Juan Pérez"
                value={name}
                onChangeText={setName}
                mode="outlined"
                style={styles.input}
                outlineStyle={styles.inputOutline}
                theme={{ 
                  colors: { 
                    primary: '#0F52BA',
                    onSurfaceVariant: '#64748B',
                    outline: '#E2E8F0',
                  } 
                }}
                left={<TextInput.Icon icon="person-outline" color="#64748B" />}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Correo electrónico</Text>
              <TextInput
                placeholder="juan@utpl.edu.ec"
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

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Confirmar contraseña</Text>
              <TextInput
                placeholder="••••••••"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                mode="outlined"
                secureTextEntry={secureTextConfirm}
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
                    icon={secureTextConfirm ? 'eye' : 'eye-off'}
                    onPress={() => setSecureTextConfirm(!secureTextConfirm)}
                    color="#64748B"
                  />
                }
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Carrera</Text>
              <TextInput
                placeholder="Ingeniería en Sistemas"
                value={career}
                onChangeText={setCareer}
                mode="outlined"
                style={styles.input}
                outlineStyle={styles.inputOutline}
                theme={{ 
                  colors: { 
                    primary: '#0F52BA',
                    onSurfaceVariant: '#64748B',
                    outline: '#E2E8F0',
                  } 
                }}
                left={<TextInput.Icon icon="school-outline" color="#64748B" />}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Semestre</Text>
              <TextInput
                placeholder="6to Semestre"
                value={semester}
                onChangeText={setSemester}
                mode="outlined"
                style={styles.input}
                outlineStyle={styles.inputOutline}
                theme={{ 
                  colors: { 
                    primary: '#0F52BA',
                    onSurfaceVariant: '#64748B',
                    outline: '#E2E8F0',
                  } 
                }}
                left={<TextInput.Icon icon="calendar-outline" color="#64748B" />}
              />
            </View>
            
            <Button
              mode="contained"
              onPress={handleRegister}
              disabled={loading}
              style={styles.registerButton}
              contentStyle={styles.registerButtonContent}
              buttonColor="#0F52BA"
              labelStyle={styles.registerButtonLabel}
            >
              {loading ? <ActivityIndicator color="#FFF" /> : 'Crear cuenta'}
            </Button>

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>¿Ya tienes una cuenta? </Text>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.loginLink}>Inicia sesión</Text>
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
    height: scaleHeight(320),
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
  backButton: {
    position: 'absolute',
    top: scaleHeight(56),
    left: scaleWidth(20),
    width: scaleWidth(44),
    height: scaleWidth(44),
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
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
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: scaleHeight(8),
    marginLeft: scaleWidth(4),
  },
  input: {
    backgroundColor: '#F8FAFC',
    fontSize: scaleFont(16),
  },
  inputOutline: {
    borderRadius: scaleWidth(16),
    borderWidth: 1.5,
  },
  registerButton: {
    borderRadius: scaleWidth(16),
    elevation: 4,
    shadowColor: '#0F52BA',
    shadowOffset: { width: 0, height: scaleHeight(4) },
    shadowOpacity: 0.3,
    shadowRadius: scaleWidth(8),
    marginTop: scaleHeight(8),
  },
  registerButtonContent: {
    paddingVertical: scaleHeight(8),
  },
  registerButtonLabel: {
    fontSize: scaleFont(16),
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: scaleHeight(24),
  },
  loginText: {
    fontSize: scaleFont(15),
    color: '#64748B',
  },
  loginLink: {
    fontSize: scaleFont(15),
    color: '#0F52BA',
    fontWeight: '700',
  },
});
