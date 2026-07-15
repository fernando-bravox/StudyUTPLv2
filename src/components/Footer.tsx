import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useResponsive } from '../utils/responsive';

export const Footer: React.FC = () => {
  const { scaleWidth, scaleHeight, scaleFont, isDesktop } = useResponsive();

  return (
    <View style={{
      backgroundColor: '#FFFFFF',
      marginTop: 'auto',
      paddingTop: scaleHeight(16),
      paddingBottom: scaleHeight(16),
      paddingHorizontal: isDesktop ? scaleWidth(40) : scaleWidth(24),
      borderTopWidth: 1.5,
      borderTopColor: '#E6D7F5',
    }}>
      <View style={{
        maxWidth: scaleWidth(1200),
        width: '100%',
        marginLeft: 'auto',
        marginRight: 'auto',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: scaleWidth(20),
      }}>
        {/* Logo and Copyright */}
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
          }}>
            <Ionicons name="book" size={scaleFont(20)} color="#FFFFFF" />
          </View>
          <Text style={{
            fontSize: scaleFont(14),
            fontWeight: '700',
            color: '#8E8EA9',
          }}>
            © 2025 StudyUTPL
          </Text>
        </View>

        {/* Social Links */}
        <View style={{
          flexDirection: 'row',
          gap: scaleWidth(12),
        }}>
          <TouchableOpacity style={{
            width: scaleWidth(36),
            height: scaleWidth(36),
            borderRadius: scaleWidth(10),
            backgroundColor: '#F5F0FA',
            justifyContent: 'center',
            alignItems: 'center',
          }} activeOpacity={0.7}>
            <Ionicons name="logo-twitter" size={scaleFont(18)} color="#9B7ED9" />
          </TouchableOpacity>
          <TouchableOpacity style={{
            width: scaleWidth(36),
            height: scaleWidth(36),
            borderRadius: scaleWidth(10),
            backgroundColor: '#F5F0FA',
            justifyContent: 'center',
            alignItems: 'center',
          }} activeOpacity={0.7}>
            <Ionicons name="logo-instagram" size={scaleFont(18)} color="#9B7ED9" />
          </TouchableOpacity>
          <TouchableOpacity style={{
            width: scaleWidth(36),
            height: scaleWidth(36),
            borderRadius: scaleWidth(10),
            backgroundColor: '#F5F0FA',
            justifyContent: 'center',
            alignItems: 'center',
          }} activeOpacity={0.7}>
            <Ionicons name="logo-github" size={scaleFont(18)} color="#9B7ED9" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
