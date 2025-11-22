// src/screens/AddExerciseScreen.tsx
import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { v4 as uuidv4 } from 'uuid';
import { loadExercises, saveExercises } from '../utils/storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'AddExercise'>;

export default function AddExerciseScreen({ navigation }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const onSave = async () => {
    if (!name.trim()) {
      Alert.alert('Validation', 'Please enter a name');
      return;
    }
    const list = await loadExercises();
    const newItem = { id: uuidv4(), name: name.trim(), description: description.trim(), image: image.trim() || undefined, completed: false };
    const updated = [newItem, ...list];
    await saveExercises(updated);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <TextInput placeholder="Name" style={styles.input} value={name} onChangeText={setName} />
      <TextInput placeholder="Description" style={[styles.input, { height: 100 }]} value={description} onChangeText={setDescription} multiline />
      <TextInput placeholder="Image URL (optional)" style={styles.input} value={image} onChangeText={setImage} />
      <Button title="Save Exercise" onPress={onSave} />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#fff' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8, marginBottom: 12 },
});
