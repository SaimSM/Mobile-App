import AsyncStorage from '@react-native-async-storage/async-storage';
import { Exercise } from '../types';

const KEY = 'EXERCISES_V1';

export async function loadExercises(): Promise<Exercise[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('loadExercises error', e);
    return [];
  }
}

export async function saveExercises(list: Exercise[]) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch (e) {
    console.warn('saveExercises error', e);
  }
}
