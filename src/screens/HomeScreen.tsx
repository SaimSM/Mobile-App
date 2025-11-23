import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  Button,
  StyleSheet,
  RefreshControl,
  Text,
  Alert,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Exercise, RootStackParamList } from '../types';
import ExerciseItem from '../components/ExerciseItem';
import { loadExercises, saveExercises } from '../utils/storage';


type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  // hydrate loads from storage, seeds defaults if empty
  const hydrate = useCallback(async () => {
    console.log('[home] hydrate start');
    try {
      const list = await loadExercises();
      console.log('[home] loadExercises returned length:', list.length, 'raw:', list);

      if (!list || list.length === 0) {
        console.log('[home] no saved exercises — seeding defaults');
        const now = Date.now().toString();
        const seed: Exercise[] = [
          {
            id: `${now}-1`,
            name: 'Push Ups',
            description: 'Strengthens upper body',
            image: 'https://cdn-icons-png.flaticon.com/512/3043/3043888.png',
            completed: false,
          },
          {
            id: `${now}-2`,
            name: 'Squats',
            description: 'Improves leg strength',
            image: 'https://cdn-icons-png.flaticon.com/512/2936/2936886.png',
            completed: false,
          },
        ];
        setExercises(seed);
        await saveExercises(seed);
        console.log('[home] seed saved');
      } else {
        setExercises(list);
      }
    } catch (e) {
      console.warn('[home] hydrate error', e);
      Alert.alert('Error', 'Could not load exercises. See console for details.');
    } finally {
      console.log('[home] hydrate finished');
    }
  }, []);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const onToggle = async (id: string) => {
    try {
      const updated = exercises.map((e) => (e.id === id ? { ...e, completed: !e.completed } : e));
      setExercises(updated);
      await saveExercises(updated);
      console.log('[home] toggled complete id=', id);
    } catch (e) {
      console.warn('[home] onToggle error', e);
      Alert.alert('Error', 'Could not update exercise status.');
    }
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
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ExerciseItem
            exercise={item}
            onPress={() => navigation.navigate('ExerciseDetail', { exercise: item })}
            onToggle={() => onToggle(item.id)}
          />
          
        )}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text>No exercises yet. Add one!</Text>
          </View>
        }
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
