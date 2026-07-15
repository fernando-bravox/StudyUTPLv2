import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, StatusBar } from 'react-native';
import { TextInput, Button, ActivityIndicator } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useAppContext } from '../context/AppContext';
import { useResponsive } from '../utils/responsive';

type RegisterScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Register'>;

export const RegisterScreen: React.FC = () => {
  const navigation = useNavigation<RegisterScreenNavigationProp>();
  const { register } = useAppContext();
  const { scaleWidth, scaleHeight, scaleFont, isDesktop, isTablet, width } = useResponsive();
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

  const shouldShowSplitLayout = isDesktop || (isTablet && width > 850);

  return (
    <KeyboardAvoidingView
      style={{
        flex: 1,
        backgroundColor: '#EDE7F6',
        padding: isDesktop ? scaleWidth(24) : scaleWidth(12),
      }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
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
        {shouldShowSplitLayout ? (
          // Split layout for desktop and large tablets
          <View style={{
            flex: 1,
            flexDirection: 'row',
          }}>
            {/* Left side - Image and branding */}
            <View style={{
              flex: 1,
              backgroundColor: '#9B7ED9',
              padding: scaleWidth(48),
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Decorative background elements */}
              <View style={{
                position: 'absolute',
                width: scaleWidth(400),
                height: scaleWidth(400),
                borderRadius: scaleWidth(200),
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                top: -scaleHeight(100),
                right: -scaleWidth(100),
              }} />
              <View style={{
                position: 'absolute',
                width: scaleWidth(300),
                height: scaleWidth(300),
                borderRadius: scaleWidth(150),
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                bottom: -scaleHeight(80),
                left: -scaleWidth(80),
              }} />

              <View style={{
                alignItems: 'center',
                zIndex: 1,
              }}>
                <View style={{
                  width: scaleWidth(160),
                  height: scaleWidth(160),
                  backgroundColor: '#FFFFFF',
                  borderRadius: scaleWidth(48),
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: scaleHeight(32),
                  shadowColor: '#000000',
                  shadowOffset: { width: 0, height: scaleHeight(12) },
                  shadowOpacity: 0.2,
                  shadowRadius: scaleWidth(32),
                  elevation: 16,
                }}>
                  <Text style={{
                    fontSize: scaleFont(80),
                  }}>📚</Text>
                </View>
                <Text style={{
                  fontSize: scaleFont(40),
                  fontWeight: '900',
                  color: '#FFFFFF',
                  marginBottom: scaleHeight(16),
                  letterSpacing: 1,
                }}>StudyUTPL</Text>
                <Text style={{
                  fontSize: scaleFont(18),
                  color: 'rgba(255, 255, 255, 0.85)',
                  textAlign: 'center',
                  fontWeight: '500',
                  lineHeight: scaleHeight(28),
                  maxWidth: scaleWidth(380),
                }}>Crea tu cuenta y empieza a organizar tu vida académica de manera simple y efectiva.</Text>
              </View>
            </View>

            {/* Right side - Form */}
            <View style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              padding: scaleWidth(48),
              backgroundColor: '#F5F0FA',
            }}>
              <ScrollView showsVerticalScrollIndicator={true}>
                <View style={{
                  width: '100%',
                  maxWidth: scaleWidth(480),
                }}>
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: scaleHeight(20),
                  }}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={{
                      marginRight: scaleWidth(16),
                      width: scaleWidth(40),
                      height: scaleWidth(40),
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                      <Ionicons name="arrow-back" size={scaleFont(24)} color="#4A4A68" />
                    </TouchableOpacity>
                  </View>
                  
                  <Text style={{
                    fontSize: scaleFont(32),
                    fontWeight: '900',
                    color: '#4A4A68',
                    marginBottom: scaleHeight(8),
                  }}>Crear Cuenta</Text>
                  <Text style={{
                    fontSize: scaleFont(16),
                    color: '#8E8EA9',
                    marginBottom: scaleHeight(32),
                    fontWeight: '500',
                  }}>Únete a nuestra comunidad de estudiantes</Text>

                  <View style={{
                    marginBottom: scaleHeight(20),
                  }}>
                    <Text style={{
                      fontSize: scaleFont(15),
                      fontWeight: '700',
                      color: '#4A4A68',
                      marginBottom: scaleHeight(10),
                      marginLeft: scaleWidth(4),
                    }}>Nombre completo</Text>
                    <TextInput
                      placeholder="Juan Pérez"
                      value={name}
                      onChangeText={setName}
                      mode="outlined"
                      style={{
                        backgroundColor: '#FFFFFF',
                        fontSize: scaleFont(16),
                      }}
                      outlineStyle={{
                        borderRadius: scaleWidth(16),
                        borderWidth: 1.5,
                      }}
                      theme={{ 
                        colors: { 
                          primary: '#9B7ED9',
                          onSurfaceVariant: '#8E8EA9',
                          outline: '#E6D7F5',
                        } 
                      }}
                      left={<TextInput.Icon icon="person-outline" color="#8E8EA9" />}
                    />
                  </View>

                  <View style={{
                    marginBottom: scaleHeight(20),
                  }}>
                    <Text style={{
                      fontSize: scaleFont(15),
                      fontWeight: '700',
                      color: '#4A4A68',
                      marginBottom: scaleHeight(10),
                      marginLeft: scaleWidth(4),
                    }}>Correo electrónico</Text>
                    <TextInput
                      placeholder="juan@utpl.edu.ec"
                      value={email}
                      onChangeText={setEmail}
                      mode="outlined"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      style={{
                        backgroundColor: '#FFFFFF',
                        fontSize: scaleFont(16),
                      }}
                      outlineStyle={{
                        borderRadius: scaleWidth(16),
                        borderWidth: 1.5,
                      }}
                      theme={{ 
                        colors: { 
                          primary: '#9B7ED9',
                          onSurfaceVariant: '#8E8EA9',
                          outline: '#E6D7F5',
                        } 
                      }}
                      left={<TextInput.Icon icon="email" color="#8E8EA9" />}
                    />
                  </View>

                  <View style={{
                    marginBottom: scaleHeight(20),
                  }}>
                    <Text style={{
                      fontSize: scaleFont(15),
                      fontWeight: '700',
                      color: '#4A4A68',
                      marginBottom: scaleHeight(10),
                      marginLeft: scaleWidth(4),
                    }}>Contraseña</Text>
                    <TextInput
                      placeholder="••••••••"
                      value={password}
                      onChangeText={setPassword}
                      mode="outlined"
                      secureTextEntry={secureText}
                      style={{
                        backgroundColor: '#FFFFFF',
                        fontSize: scaleFont(16),
                      }}
                      outlineStyle={{
                        borderRadius: scaleWidth(16),
                        borderWidth: 1.5,
                      }}
                      theme={{ 
                        colors: { 
                          primary: '#9B7ED9',
                          onSurfaceVariant: '#8E8EA9',
                          outline: '#E6D7F5',
                        } 
                      }}
                      left={<TextInput.Icon icon="lock" color="#8E8EA9" />}
                      right={
                        <TextInput.Icon
                          icon={secureText ? 'eye' : 'eye-off'}
                          onPress={() => setSecureText(!secureText)}
                          color="#8E8EA9"
                        />
                      }
                    />
                  </View>

                  <View style={{
                    marginBottom: scaleHeight(20),
                  }}>
                    <Text style={{
                      fontSize: scaleFont(15),
                      fontWeight: '700',
                      color: '#4A4A68',
                      marginBottom: scaleHeight(10),
                      marginLeft: scaleWidth(4),
                    }}>Confirmar contraseña</Text>
                    <TextInput
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                      mode="outlined"
                      secureTextEntry={secureTextConfirm}
                      style={{
                        backgroundColor: '#FFFFFF',
                        fontSize: scaleFont(16),
                      }}
                      outlineStyle={{
                        borderRadius: scaleWidth(16),
                        borderWidth: 1.5,
                      }}
                      theme={{ 
                        colors: { 
                          primary: '#9B7ED9',
                          onSurfaceVariant: '#8E8EA9',
                          outline: '#E6D7F5',
                        } 
                      }}
                      left={<TextInput.Icon icon="lock" color="#8E8EA9" />}
                      right={
                        <TextInput.Icon
                          icon={secureTextConfirm ? 'eye' : 'eye-off'}
                          onPress={() => setSecureTextConfirm(!secureTextConfirm)}
                          color="#8E8EA9"
                        />
                      }
                    />
                  </View>

                  <View style={{
                    marginBottom: scaleHeight(20),
                  }}>
                    <Text style={{
                      fontSize: scaleFont(15),
                      fontWeight: '700',
                      color: '#4A4A68',
                      marginBottom: scaleHeight(10),
                      marginLeft: scaleWidth(4),
                    }}>Carrera</Text>
                    <TextInput
                      placeholder="Ingeniería en Sistemas"
                      value={career}
                      onChangeText={setCareer}
                      mode="outlined"
                      style={{
                        backgroundColor: '#FFFFFF',
                        fontSize: scaleFont(16),
                      }}
                      outlineStyle={{
                        borderRadius: scaleWidth(16),
                        borderWidth: 1.5,
                      }}
                      theme={{ 
                        colors: { 
                          primary: '#9B7ED9',
                          onSurfaceVariant: '#8E8EA9',
                          outline: '#E6D7F5',
                        } 
                      }}
                      left={<TextInput.Icon icon="school-outline" color="#8E8EA9" />}
                    />
                  </View>

                  <View style={{
                    marginBottom: scaleHeight(24),
                  }}>
                    <Text style={{
                      fontSize: scaleFont(15),
                      fontWeight: '700',
                      color: '#4A4A68',
                      marginBottom: scaleHeight(10),
                      marginLeft: scaleWidth(4),
                    }}>Semestre</Text>
                    <TextInput
                      placeholder="6to Semestre"
                      value={semester}
                      onChangeText={setSemester}
                      mode="outlined"
                      style={{
                        backgroundColor: '#FFFFFF',
                        fontSize: scaleFont(16),
                      }}
                      outlineStyle={{
                        borderRadius: scaleWidth(16),
                        borderWidth: 1.5,
                      }}
                      theme={{ 
                        colors: { 
                          primary: '#9B7ED9',
                          onSurfaceVariant: '#8E8EA9',
                          outline: '#E6D7F5',
                        } 
                      }}
                      left={<TextInput.Icon icon="calendar-outline" color="#8E8EA9" />}
                    />
                  </View>
                  
                  <Button
                    mode="contained"
                    onPress={handleRegister}
                    disabled={loading}
                    style={{
                      borderRadius: scaleWidth(16),
                      elevation: 4,
                      shadowColor: '#9B7ED9',
                      shadowOffset: { width: 0, height: scaleHeight(4) },
                      shadowOpacity: 0.3,
                      shadowRadius: scaleWidth(12),
                    }}
                    contentStyle={{
                      paddingVertical: scaleHeight(10),
                    }}
                    buttonColor="#9B7ED9"
                    labelStyle={{
                      fontSize: scaleFont(16),
                      fontWeight: '800',
                      letterSpacing: 0.5,
                    }}
                  >
                    {loading ? <ActivityIndicator color="#FFFFFF" /> : 'Crear cuenta'}
                  </Button>

                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: scaleHeight(28),
                  }}>
                    <Text style={{
                      fontSize: scaleFont(15),
                      color: '#8E8EA9',
                      fontWeight: '500',
                    }}>¿Ya tienes una cuenta? </Text>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                      <Text style={{
                        fontSize: scaleFont(15),
                        color: '#9B7ED9',
                        fontWeight: '800',
                      }}>Inicia sesión</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </ScrollView>
            </View>
          </View>
        ) : (
          // Compact layout for mobile and small tablets
          <View style={{
            flex: 1,
            backgroundColor: '#F5F0FA',
          }}>
            <ScrollView 
              contentContainerStyle={{
                flexGrow: 1,
                paddingTop: scaleHeight(24),
                paddingBottom: scaleHeight(40),
                paddingHorizontal: scaleWidth(24),
                alignItems: 'center',
              }}
              showsVerticalScrollIndicator={true}
            >
              {/* Compact branding header */}
              <View style={{
                marginBottom: scaleHeight(28),
                alignItems: 'center',
                width: '100%',
              }}>
                <View style={{
                  width: '100%',
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: scaleHeight(16),
                }}>
                  <TouchableOpacity onPress={() => navigation.goBack()} style={{
                    width: scaleWidth(44),
                    height: scaleWidth(44),
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                    <Ionicons name="arrow-back" size={scaleFont(24)} color="#4A4A68" />
                  </TouchableOpacity>
                </View>
                
                <View style={{
                  width: scaleWidth(100),
                  height: scaleWidth(100),
                  backgroundColor: '#9B7ED9',
                  borderRadius: scaleWidth(32),
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: scaleHeight(16),
                  shadowColor: '#9B7ED9',
                  shadowOffset: { width: 0, height: scaleHeight(8) },
                  shadowOpacity: 0.25,
                  shadowRadius: scaleWidth(16),
                  elevation: 12,
                }}>
                  <Text style={{
                    fontSize: scaleFont(48),
                  }}>📚</Text>
                </View>
                <Text style={{
                  fontSize: scaleFont(28),
                  fontWeight: '900',
                  color: '#4A4A68',
                  marginBottom: scaleHeight(4),
                }}>StudyUTPL</Text>
                <Text style={{
                  fontSize: scaleFont(15),
                  color: '#8E8EA9',
                  fontWeight: '500',
                }}>Crea tu cuenta</Text>
              </View>

              {/* Compact form */}
              <View style={{
                backgroundColor: '#FFFFFF',
                width: '100%',
                maxWidth: scaleWidth(400),
                borderRadius: scaleWidth(28),
                padding: scaleWidth(28),
                shadowColor: '#9B7ED9',
                shadowOffset: { width: 0, height: scaleHeight(4) },
                shadowOpacity: 0.08,
                shadowRadius: scaleWidth(24),
                elevation: 6,
              }}>
                <Text style={{
                  fontSize: scaleFont(24),
                  fontWeight: '900',
                  color: '#4A4A68',
                  marginBottom: scaleHeight(6),
                }}>Crear Cuenta</Text>
                <Text style={{
                  fontSize: scaleFont(15),
                  color: '#8E8EA9',
                  marginBottom: scaleHeight(28),
                }}>Únete a la comunidad</Text>

                <View style={{
                  marginBottom: scaleHeight(20),
                }}>
                  <Text style={{
                    fontSize: scaleFont(14),
                    fontWeight: '700',
                    color: '#4A4A68',
                    marginBottom: scaleHeight(8),
                    marginLeft: scaleWidth(4),
                  }}>Nombre completo</Text>
                  <TextInput
                    placeholder="Juan Pérez"
                    value={name}
                    onChangeText={setName}
                    mode="outlined"
                    style={{
                      backgroundColor: '#F5F0FA',
                      fontSize: scaleFont(16),
                    }}
                    outlineStyle={{
                      borderRadius: scaleWidth(16),
                      borderWidth: 1.5,
                    }}
                    theme={{ 
                      colors: { 
                        primary: '#9B7ED9',
                        onSurfaceVariant: '#8E8EA9',
                        outline: '#E6D7F5',
                      } 
                    }}
                    left={<TextInput.Icon icon="person-outline" color="#8E8EA9" />}
                  />
                </View>

                <View style={{
                  marginBottom: scaleHeight(20),
                }}>
                  <Text style={{
                    fontSize: scaleFont(14),
                    fontWeight: '700',
                    color: '#4A4A68',
                    marginBottom: scaleHeight(8),
                    marginLeft: scaleWidth(4),
                  }}>Correo electrónico</Text>
                  <TextInput
                    placeholder="juan@utpl.edu.ec"
                    value={email}
                    onChangeText={setEmail}
                    mode="outlined"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    style={{
                      backgroundColor: '#F5F0FA',
                      fontSize: scaleFont(16),
                    }}
                    outlineStyle={{
                      borderRadius: scaleWidth(16),
                      borderWidth: 1.5,
                    }}
                    theme={{ 
                      colors: { 
                        primary: '#9B7ED9',
                        onSurfaceVariant: '#8E8EA9',
                        outline: '#E6D7F5',
                      } 
                    }}
                    left={<TextInput.Icon icon="email" color="#8E8EA9" />}
                  />
                </View>

                <View style={{
                  marginBottom: scaleHeight(20),
                }}>
                  <Text style={{
                    fontSize: scaleFont(14),
                    fontWeight: '700',
                    color: '#4A4A68',
                    marginBottom: scaleHeight(8),
                    marginLeft: scaleWidth(4),
                  }}>Contraseña</Text>
                  <TextInput
                    placeholder="••••••••"
                    value={password}
                    onChangeText={setPassword}
                    mode="outlined"
                    secureTextEntry={secureText}
                    style={{
                      backgroundColor: '#F5F0FA',
                      fontSize: scaleFont(16),
                    }}
                    outlineStyle={{
                      borderRadius: scaleWidth(16),
                      borderWidth: 1.5,
                    }}
                    theme={{ 
                      colors: { 
                        primary: '#9B7ED9',
                        onSurfaceVariant: '#8E8EA9',
                        outline: '#E6D7F5',
                      } 
                    }}
                    left={<TextInput.Icon icon="lock" color="#8E8EA9" />}
                    right={
                      <TextInput.Icon
                        icon={secureText ? 'eye' : 'eye-off'}
                        onPress={() => setSecureText(!secureText)}
                        color="#8E8EA9"
                      />
                    }
                  />
                </View>

                <View style={{
                  marginBottom: scaleHeight(20),
                }}>
                  <Text style={{
                    fontSize: scaleFont(14),
                    fontWeight: '700',
                    color: '#4A4A68',
                    marginBottom: scaleHeight(8),
                    marginLeft: scaleWidth(4),
                  }}>Confirmar contraseña</Text>
                  <TextInput
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    mode="outlined"
                    secureTextEntry={secureTextConfirm}
                    style={{
                      backgroundColor: '#F5F0FA',
                      fontSize: scaleFont(16),
                    }}
                    outlineStyle={{
                      borderRadius: scaleWidth(16),
                      borderWidth: 1.5,
                    }}
                    theme={{ 
                      colors: { 
                        primary: '#9B7ED9',
                        onSurfaceVariant: '#8E8EA9',
                        outline: '#E6D7F5',
                      } 
                    }}
                    left={<TextInput.Icon icon="lock" color="#8E8EA9" />}
                    right={
                      <TextInput.Icon
                        icon={secureTextConfirm ? 'eye' : 'eye-off'}
                        onPress={() => setSecureTextConfirm(!secureTextConfirm)}
                        color="#8E8EA9"
                      />
                    }
                  />
                </View>

                <View style={{
                  marginBottom: scaleHeight(20),
                }}>
                  <Text style={{
                    fontSize: scaleFont(14),
                    fontWeight: '700',
                    color: '#4A4A68',
                    marginBottom: scaleHeight(8),
                    marginLeft: scaleWidth(4),
                  }}>Carrera</Text>
                  <TextInput
                    placeholder="Ingeniería en Sistemas"
                    value={career}
                    onChangeText={setCareer}
                    mode="outlined"
                    style={{
                      backgroundColor: '#F5F0FA',
                      fontSize: scaleFont(16),
                    }}
                    outlineStyle={{
                      borderRadius: scaleWidth(16),
                      borderWidth: 1.5,
                    }}
                    theme={{ 
                      colors: { 
                        primary: '#9B7ED9',
                        onSurfaceVariant: '#8E8EA9',
                        outline: '#E6D7F5',
                      } 
                    }}
                    left={<TextInput.Icon icon="school-outline" color="#8E8EA9" />}
                  />
                </View>

                <View style={{
                  marginBottom: scaleHeight(20),
                }}>
                  <Text style={{
                    fontSize: scaleFont(14),
                    fontWeight: '700',
                    color: '#4A4A68',
                    marginBottom: scaleHeight(8),
                    marginLeft: scaleWidth(4),
                  }}>Semestre</Text>
                  <TextInput
                    placeholder="6to Semestre"
                    value={semester}
                    onChangeText={setSemester}
                    mode="outlined"
                    style={{
                      backgroundColor: '#F5F0FA',
                      fontSize: scaleFont(16),
                    }}
                    outlineStyle={{
                      borderRadius: scaleWidth(16),
                      borderWidth: 1.5,
                    }}
                    theme={{ 
                      colors: { 
                        primary: '#9B7ED9',
                        onSurfaceVariant: '#8E8EA9',
                        outline: '#E6D7F5',
                      } 
                    }}
                    left={<TextInput.Icon icon="calendar-outline" color="#8E8EA9" />}
                  />
                </View>
                
                <Button
                  mode="contained"
                  onPress={handleRegister}
                  disabled={loading}
                  style={{
                    borderRadius: scaleWidth(16),
                    elevation: 4,
                    shadowColor: '#9B7ED9',
                    shadowOffset: { width: 0, height: scaleHeight(4) },
                    shadowOpacity: 0.3,
                    shadowRadius: scaleWidth(10),
                  }}
                  contentStyle={{
                    paddingVertical: scaleHeight(10),
                  }}
                  buttonColor="#9B7ED9"
                  labelStyle={{
                    fontSize: scaleFont(16),
                    fontWeight: '800',
                    letterSpacing: 0.3,
                  }}
                >
                  {loading ? <ActivityIndicator color="#FFFFFF" /> : 'Crear cuenta'}
                </Button>

                <View style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: scaleHeight(28),
                }}>
                  <Text style={{
                    fontSize: scaleFont(15),
                    color: '#8E8EA9',
                    fontWeight: '500',
                  }}>¿Ya tienes una cuenta? </Text>
                  <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={{
                      fontSize: scaleFont(15),
                      color: '#9B7ED9',
                      fontWeight: '800',
                    }}>Inicia sesión</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </View>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};
