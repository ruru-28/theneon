import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import GradientButton from '../components/gradientButton';

export default function ResultsScreen({ route, navigation }) {
  const { answers } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Results</Text>

      {Object.entries(answers).map(([key, value]) => (
        <View key={key} style={styles.card}>
          <Text style={styles.key}>{key}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
      ))}

      <GradientButton
        text="Start Again"
        onPress={() => navigation.popToTop()}
        style={{marginTop:50}}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '600',
    color: 'white',
    marginBottom: 20,
    marginTop: 60,
  },
  card: {
    backgroundColor: '#1C1C2E',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    width: '100%'
  },
  key: {
    color: '#8E6CFF',
    marginBottom: 4,
  },
  value: {
    color: 'white',
    fontSize: 16,
  },
});