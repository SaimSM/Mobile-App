// src/screens/ExerciseDetailScreen.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ExerciseDetail'>;

export default function ExerciseDetailScreen({ route }: Props) {
  const { exercise } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {exercise.image ? <Image source={{ uri: exercise.image }} style={styles.image} /> : null}
      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.desc}>{exercise.description}</Text>
      <Text style={styles.meta}>{exercise.completed ? 'Status: Completed' : 'Status: Not completed'}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'center' },
  image: { width: 220, height: 220, borderRadius: 12, marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 6 },
  desc: { fontSize: 16, textAlign: 'center' },
  meta: { marginTop: 12, color: '#333' },
});
