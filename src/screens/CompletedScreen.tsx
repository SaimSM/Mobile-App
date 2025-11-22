// src/screens/CompletedScreen.tsx
import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { loadExercises } from '../utils/storage';
import ExerciseItem from '../components/ExerciseItem';
import { Exercise } from '../types';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Completed'>;

export default function CompletedScreen({ navigation }: Props) {
  const [list, setList] = useState<Exercise[]>([]);

  useEffect(() => {
    (async () => {
      const all = await loadExercises();
      setList(all.filter(x => x.completed));
    })();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        data={list}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <ExerciseItem exercise={item} onPress={() => navigation.navigate('ExerciseDetail', { exercise: item })} />
        )}
        ListEmptyComponent={<View style={styles.empty}><Text>No completed exercises yet.</Text></View>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12, backgroundColor: '#f7f7f7' },
  empty: { marginTop: 36, alignItems: 'center' },
});
