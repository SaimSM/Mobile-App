import AsyncStorage from '@react-native-async-storage/async-storage';
import { Exercise } from '../types';

const KEY = 'EXERCISES_V1';

export async function loadExercises(): Promise<Exercise[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    console.log('[storage] loadExercises raw ->', raw);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn('[storage] loadExercises error', e);
    return [];
  }
}

export async function saveExercises(list: Exercise[]) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
    console.log('[storage] saveExercises saved, length=', list.length);
  } catch (e) {
    console.warn('[storage] saveExercises error', e);
  }
}
