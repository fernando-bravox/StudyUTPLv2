import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useResponsive } from '../utils/responsive';

type SplashScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Splash'>;

export const SplashScreen: React.FC = () => {
  const navigation = useNavigation<SplashScreenNavigationProp>();
  const { scaleWidth, scaleHeight, scaleFont } = useResponsive();
  
  // Animaciones
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const bgAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animación paralela
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 7,
        tension: 50,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigation, fadeAnim, scaleAnim, slideAnim]);

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#F5F0FA',
      justifyContent: 'center',
      alignItems: 'center',
      overflow: 'hidden',
    }}>
      {/* Elementos decorativos de fondo */}
      <View style={{
        position: 'absolute',
        width: scaleWidth(400),
        height: scaleWidth(400),
        borderRadius: scaleWidth(200),
        backgroundColor: '#E6D7F5',
        top: -scaleHeight(100),
        right: -scaleWidth(100),
      }} />
      <View style={{
        position: 'absolute',
        width: scaleWidth(300),
        height: scaleWidth(300),
        borderRadius: scaleWidth(150),
        backgroundColor: '#F5C8D5',
        bottom: -scaleHeight(80),
        left: -scaleWidth(80),
      }} />
      
      <Animated.View
        style={[
          {
            alignItems: 'center',
            zIndex: 1,
          },
          {
            opacity: fadeAnim,
            transform: [
              { scale: scaleAnim },
              { translateY: slideAnim }
            ],
          },
        ]}
      >
        <View style={{
          marginBottom: scaleHeight(32),
        }}>
          <View style={{
            width: scaleWidth(140),
            height: scaleWidth(140),
            borderRadius: scaleWidth(70),
            backgroundColor: '#CBB2E6',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <View style={{
              width: scaleWidth(110),
              height: scaleWidth(110),
              borderRadius: scaleWidth(55),
              backgroundColor: '#FFFFFF',
              justifyContent: 'center',
              alignItems: 'center',
              shadowColor: '#9B7ED9',
              shadowOffset: { width: 0, height: scaleHeight(12) },
              shadowOpacity: 0.2,
              shadowRadius: scaleWidth(24),
              elevation: 18,
            }}>
              <Ionicons name="book" size={scaleFont(56)} color="#9B7ED9" />
            </View>
          </View>
        </View>
        
        <Text style={{
          fontSize: scaleFont(42),
          fontWeight: '800',
          color: '#4A4A68',
          letterSpacing: 1,
          marginBottom: scaleHeight(16),
        }}>StudyUTPL</Text>
        <View style={{
          width: scaleWidth(80),
          height: scaleHeight(4),
          backgroundColor: '#9B7ED9',
          borderRadius: scaleWidth(2),
          marginBottom: scaleHeight(16),
        }} />
        <Text style={{
          fontSize: scaleFont(18),
          color: '#8E8EA9',
          textAlign: 'center',
          opacity: 0.9,
          fontWeight: '500',
          letterSpacing: 0.3,
          lineHeight: scaleHeight(26),
        }}>Organiza tu tiempo, alcanza tus metas.</Text>
        
        <View style={{
          marginTop: scaleHeight(48),
        }}>
          <View style={{
            width: scaleWidth(40),
            height: scaleHeight(4),
            backgroundColor: '#CBB2E6',
            borderRadius: scaleWidth(2),
            overflow: 'hidden',
          }} />
        </View>
      </Animated.View>
    </View>
  );
};
