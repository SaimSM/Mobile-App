// src/components/ExerciseItem.tsx
import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { Exercise } from '../types';

type Props = {
  exercise: Exercise;
  onPress: () => void;
  onToggle?: () => void;
};

export default function ExerciseItem({ exercise, onPress, onToggle }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {exercise.image ? (
        <Image source={{ uri: exercise.image }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]} />
      )}
      <View style={styles.content}>
        <Text style={styles.title}>{exercise.name}</Text>
        <Text numberOfLines={2}>{exercise.description}</Text>
        <View style={styles.row}>
          <Text style={styles.status}>{exercise.completed ? '✅ Done' : '⭕️ Not done'}</Text>
          {onToggle ? (
            <TouchableOpacity onPress={onToggle} style={styles.toggleBtn}>
              <Text>{exercise.completed ? 'Undo' : 'Complete'}</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 10,
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    alignItems: 'center',
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginRight: 10,
  },
  placeholder: {
    backgroundColor: '#eee',
  },
  content: {
    flex: 1,
  },
  title: { fontWeight: '700', fontSize: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  status: { fontSize: 12, color: '#333' },
  toggleBtn: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, backgroundColor: '#f0f0f0' },
});
