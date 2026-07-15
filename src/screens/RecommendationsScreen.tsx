import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Card } from 'react-native-paper';
import { sampleRecommendations } from '../data/sampleData';
import { useResponsive } from '../utils/responsive';

export const RecommendationsScreen: React.FC = () => {
  const { scaleWidth, scaleHeight, scaleFont } = useResponsive();
  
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
          paddingBottom: scaleHeight(20),
        }}
      >
        {sampleRecommendations.map(rec => (
          <Card key={rec.id} style={{
            marginBottom: scaleHeight(12),
            borderRadius: scaleWidth(20),
            backgroundColor: '#FFFFFF',
            shadowColor: '#9B7ED9',
            shadowOffset: { width: 0, height: scaleHeight(2) },
            shadowOpacity: 0.06,
            shadowRadius: scaleWidth(8),
            elevation: 2,
          }}>
            <Card.Content style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
              gap: scaleWidth(16),
            }}>
              <Text style={{
                fontSize: scaleFont(40),
              }}>{rec.icon}</Text>
              <View style={{
                flex: 1,
              }}>
                <Text style={{
                  fontSize: scaleFont(18),
                  fontWeight: '700',
                  color: '#4A4A68',
                  marginBottom: scaleHeight(8),
                }}>{rec.title}</Text>
                <Text style={{
                  fontSize: scaleFont(15),
                  color: '#8E8EA9',
                  lineHeight: scaleHeight(22),
                }}>{rec.description}</Text>
              </View>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
};
