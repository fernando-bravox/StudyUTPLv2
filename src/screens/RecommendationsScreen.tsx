import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card } from 'react-native-paper';
import { sampleRecommendations } from '../data/sampleData';

export const RecommendationsScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Recomendaciones</Text>
        <Text style={styles.subtitle}>Consejos para mejorar tu productividad</Text>
      </View>

      <ScrollView style={styles.recommendationsList} showsVerticalScrollIndicator={false}>
        {sampleRecommendations.map(recommendation => (
          <Card key={recommendation.id} style={styles.recommendationCard}>
            <Card.Content style={styles.recommendationContent}>
              <Text style={styles.recommendationIcon}>{recommendation.icon}</Text>
              <View>
                <Text style={styles.recommendationTitle}>{recommendation.title}</Text>
                <Text style={styles.recommendationDescription}>{recommendation.description}</Text>
              </View>
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
  },
  header: {
    padding: 24,
    backgroundColor: '#FFFFFF',
    paddingTop: 48,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#212121',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#757575',
  },
  recommendationsList: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  recommendationCard: {
    marginBottom: 12,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  recommendationContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  recommendationIcon: {
    fontSize: 40,
  },
  recommendationTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 8,
  },
  recommendationDescription: {
    fontSize: 15,
    color: '#757575',
    lineHeight: 22,
  },
});
