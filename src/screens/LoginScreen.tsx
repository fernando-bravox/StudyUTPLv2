import React, { useState } from 'react';
import { View, Text, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, StatusBar, Dimensions } from 'react-native';
import { TextInput, Button, ActivityIndicator } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useAppContext } from '../context/AppContext';
import { useResponsive } from '../utils/responsive';

type LoginScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const { login } = useAppContext();
  const { scaleWidth, scaleHeight, scaleFont, isDesktop, isTablet, width } = useResponsive();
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
          // Layout dividido para escritorio y tablet grande
          <ScrollView 
            style={{ flex: 1 }}
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={true}
          >
            <View style={{
              flex: 1,
              flexDirection: 'row',
              minHeight: scaleHeight(700),
            }}>
              {/* Lado izquierdo - Imagen y branding */}
              <View style={{
                flex: 1,
                backgroundColor: '#9B7ED9',
                padding: scaleWidth(48),
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Elementos decorativos de fondo */}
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
                  }}>Organiza tu vida académica, alcanza tus metas y mejora tu productividad con nuestra poderosa herramienta para estudiantes.</Text>
                </View>
              </View>

              {/* Lado derecho - Formulario */}
              <View style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                padding: scaleWidth(48),
                backgroundColor: '#F5F0FA',
              }}>
                <View style={{
                  width: '100%',
                  maxWidth: scaleWidth(480),
                }}>
                  <Text style={{
                    fontSize: scaleFont(32),
                    fontWeight: '900',
                    color: '#4A4A68',
                    marginBottom: scaleHeight(8),
                  }}>¡Bienvenido de nuevo!</Text>
                  <Text style={{
                    fontSize: scaleFont(16),
                    color: '#8E8EA9',
                    marginBottom: scaleHeight(40),
                    fontWeight: '500',
                  }}>Ingresa tus credenciales para continuar</Text>

                  <View style={{
                    marginBottom: scaleHeight(24),
                  }}>
                    <Text style={{
                      fontSize: scaleFont(15),
                      fontWeight: '700',
                      color: '#4A4A68',
                      marginBottom: scaleHeight(10),
                      marginLeft: scaleWidth(4),
                    }}>Correo electrónico</Text>
                    <TextInput
                      placeholder="ejemplo@utpl.edu.ec"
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
                    marginBottom: scaleHeight(24),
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

                  <TouchableOpacity style={{
                    alignSelf: 'flex-end',
                    marginBottom: scaleHeight(32),
                  }}>
                    <Text style={{
                      fontSize: scaleFont(14),
                      color: '#9B7ED9',
                      fontWeight: '700',
                    }}>¿Olvidaste tu contraseña?</Text>
                  </TouchableOpacity>
                  
                  <Button
                    mode="contained"
                    onPress={handleLogin}
                    disabled={loading}
                    style={{
                      borderRadius: scaleWidth(16),
                      elevation: 4,
                      shadowColor: '#9B7ED9',
                      shadowOffset: { width: 0, height: scaleHeight(4) },
                      shadowOpacity: 0.3,
                      shadowRadius: scaleWidth(12),
                      marginBottom: scaleHeight(24),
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
                    {loading ? <ActivityIndicator color="#FFFFFF" /> : 'Iniciar sesión'}
                  </Button>

                  <Button
                    mode="outlined"
                    onPress={() => navigation.replace('Main')}
                    style={{
                      borderRadius: scaleWidth(16),
                      borderWidth: 1.5,
                      marginBottom: scaleHeight(24),
                    }}
                    contentStyle={{
                      paddingVertical: scaleHeight(10),
                    }}
                    textColor="#9B7ED9"
                    theme={{ colors: { outline: '#CBB2E6' } }}
                  >
                    Continuar como invitado
                  </Button>

                  <View style={{
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                    <Text style={{
                      fontSize: scaleFont(15),
                      color: '#8E8EA9',
                      fontWeight: '500',
                    }}>¿No tienes una cuenta? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                      <Text style={{
                        fontSize: scaleFont(15),
                        color: '#9B7ED9',
                        fontWeight: '800',
                      }}>Regístrate</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>
        ) : (
          // Layout compacto para móviles y tablet pequeñas
          <View style={{
            flex: 1,
            backgroundColor: '#F5F0FA',
          }}>
            <ScrollView 
              contentContainerStyle={{
                flexGrow: 1,
                paddingTop: scaleHeight(40),
                paddingBottom: scaleHeight(40),
                paddingHorizontal: scaleWidth(24),
                alignItems: 'center',
              }}
              showsVerticalScrollIndicator={false}
            >
              {/* Header branding compacto */}
              <View style={{
                marginBottom: scaleHeight(40),
                alignItems: 'center',
              }}>
                <View style={{
                  width: scaleWidth(100),
                  height: scaleWidth(100),
                  backgroundColor: '#9B7ED9',
                  borderRadius: scaleWidth(32),
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: scaleHeight(20),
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
                  marginBottom: scaleHeight(8),
                }}>StudyUTPL</Text>
                <Text style={{
                  fontSize: scaleFont(15),
                  color: '#8E8EA9',
                  fontWeight: '500',
                }}>Bienvenido de nuevo</Text>
              </View>

              {/* Formulario compacto */}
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
                }}>¡Hola de nuevo!</Text>
                <Text style={{
                  fontSize: scaleFont(15),
                  color: '#8E8EA9',
                  marginBottom: scaleHeight(32),
                }}>Ingresa tus credenciales</Text>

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
                    placeholder="ejemplo@utpl.edu.ec"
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
                      borderRadius: scaleWidth(14),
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
                      borderRadius: scaleWidth(14),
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

                <TouchableOpacity style={{
                  alignSelf: 'flex-end',
                  marginBottom: scaleHeight(24),
                }}>
                  <Text style={{
                    fontSize: scaleFont(14),
                    color: '#9B7ED9',
                    fontWeight: '700',
                  }}>¿Olvidaste tu contraseña?</Text>
                </TouchableOpacity>
                
                <Button
                  mode="contained"
                  onPress={handleLogin}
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
                  {loading ? <ActivityIndicator color="#FFFFFF" /> : 'Iniciar sesión'}
                </Button>

                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginVertical: scaleHeight(24),
                }}>
                  <View style={{
                    flex: 1,
                    height: 1,
                    backgroundColor: '#E6D7F5',
                  }} />
                  <Text style={{
                    marginHorizontal: scaleWidth(16),
                    fontSize: scaleFont(14),
                    color: '#C4B8D8',
                    fontWeight: '500',
                  }}>o</Text>
                  <View style={{
                    flex: 1,
                    height: 1,
                    backgroundColor: '#E6D7F5',
                  }} />
                </View>

                <Button
                  mode="outlined"
                  onPress={() => navigation.replace('Main')}
                  style={{
                    borderRadius: scaleWidth(16),
                    borderWidth: 1.5,
                  }}
                  contentStyle={{
                    paddingVertical: scaleHeight(10),
                  }}
                  textColor="#9B7ED9"
                  theme={{ colors: { outline: '#CBB2E6' } }}
                >
                  Continuar como invitado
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
                  }}>¿No tienes una cuenta? </Text>
                  <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                    <Text style={{
                      fontSize: scaleFont(15),
                      color: '#9B7ED9',
                      fontWeight: '800',
                    }}>Regístrate</Text>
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
