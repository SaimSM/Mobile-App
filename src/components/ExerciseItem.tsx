import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableWithoutFeedback,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import LottieView from 'lottie-react-native';
import { Exercise } from '../types';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

type Props = {
  exercise: Exercise;
  onPress: () => void;
  onToggle?: () => void;
};

export default function ExerciseItem({ exercise, onPress, onToggle }: Props) {
  const scale = useSharedValue(1);
  const confettiRef = useRef<LottieView | null>(null);

  // play confetti when exercise becomes completed
  useEffect(() => {
    if (exercise.completed) {
      // small delay so the UI update is visible
      confettiRef.current?.play();
    } else {
      confettiRef.current?.reset();
    }
  }, [exercise.completed]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: withSpring(scale.value, { damping: 12, stiffness: 150 }) }],
    };
  });

  const handlePressIn = () => {
    scale.value = 0.97;
  };
  const handlePressOut = () => {
    scale.value = 1;
  };

  const toggle = () => {
    // smooth layout animation
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    onToggle && onToggle();
  };

  return (
    <TouchableWithoutFeedback onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <Image
          source={exercise.image ? { uri: exercise.image } : require('../../assets/placeholder.png')}
          style={styles.image}
        />

        <View style={styles.content}>
          <Text style={styles.title}>{exercise.name}</Text>
          <Text numberOfLines={2} style={styles.desc}>
            {exercise.description}
          </Text>

          <View style={styles.row}>
            <Text style={[styles.status, exercise.completed ? styles.done : styles.notDone]}>
              {exercise.completed ? 'Completed' : 'Not done'}
            </Text>

            <TouchableWithoutFeedback onPress={toggle}>
              <View style={styles.completeBtn}>
                <Text style={styles.completeBtnText}>{exercise.completed ? 'Undo' : 'Complete'}</Text>
              </View>
            </TouchableWithoutFeedback>
          </View>
        </View>

        {/* Lottie confetti - absolutely positioned inside card */}
        <View style={styles.lottieWrap} pointerEvents="none">
          <LottieView
            ref={confettiRef}
            source={require('../../assets/confetti.json')}
            loop={false}
            autoPlay={false}
            style={styles.lottie}
          />
        </View>
      </Animated.View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    padding: 14,
    marginVertical: 8,
    backgroundColor: '#fff',
    borderRadius: 14,
    // shadow / elevation
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    alignItems: 'center',
  },
  image: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: '#f0f0f0',
  },
  content: { flex: 1 },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  desc: { color: '#6b7280', fontSize: 13 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  status: { fontSize: 12 },
  done: { color: '#059669' },
  notDone: { color: '#f97316' },
  completeBtn: {
    backgroundColor: '#f2f2f6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  completeBtnText: { fontWeight: '600' },

  lottieWrap: {
    position: 'absolute',
    right: -6,
    top: -12,
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lottie: {
    width: 160,
    height: 160,
  },
});
