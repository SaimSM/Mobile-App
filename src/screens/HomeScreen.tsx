// src/screens/HomeScreen.tsx
import React, { useEffect, useState, useCallback } from 'react';
import { View, FlatList, Button, StyleSheet, RefreshControl, Text } from 'react-native';
import { Exercise } from '../types';
import ExerciseItem from '../components/ExerciseItem';
import { loadExercises, saveExercises } from '../utils/storage';
import { v4 as uuidv4 } from 'uuid';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const hydrate = useCallback(async () => {
    const list = await loadExercises();
    // if no exercises yet, seed with two examples
    if (list.length === 0) {
      const seed: Exercise[] = [
        { id: uuidv4(), name: 'Push Ups', description: 'Strengthens upper body', image: 'https://cdn-icons-png.flaticon.com/512/3043/3043888.png' },
        { id: uuidv4(), name: 'Squats', description: 'Improves leg strength', image: 'https://cdn-icons-png.flaticon.com/512/2936/2936886.png' },
      ];
      setExercises(seed);
      await saveExercises(seed);
    } else {
      setExercises(list);
    }
  }, []);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const onToggle = async (id: string) => {
    const updated = exercises.map(e => (e.id === id ? { ...e, completed: !e.completed } : e));
    setExercises(updated);
    await saveExercises(updated);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await hydrate();
    setRefreshing(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.actions}>
        <Button title="Add" onPress={() => navigation.navigate('AddExercise')} />
        <Button title="Completed" onPress={() => navigation.navigate('Completed')} />
        <Button title="Motivation" onPress={() => navigation.navigate('Quotes')} />
      </View>

      <FlatList
        data={exercises}
        keyExtractor={(it) => it.id}
        renderItem={({ item }) => (
          <ExerciseItem
            exercise={item}
            onPress={() => navigation.navigate('ExerciseDetail', { exercise: item })}
            onToggle={() => onToggle(item.id)}
          />
        )}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={<View style={styles.empty}><Text>No exercises yet. Add one!</Text></View>}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#f7f7f7' },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  empty: { alignItems: 'center', marginTop: 40 },
});
