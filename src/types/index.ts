export type Exercise = {
  id: string;
  name: string;
  description: string;
  image?: string;
  completed?: boolean;
};

export type RootStackParamList = {
  Home: undefined;
  ExerciseDetail: { exercise: Exercise };
  AddExercise: undefined;
  Completed: undefined;
  Quotes: undefined;
};
