import React from 'react';
import { Animated, Image, Pressable, StyleSheet } from 'react-native';
import { BALL_ANSWERS, BallNumber } from '../constants/ballAssets';

interface MagicBallCardProps {
  ballNumber: BallNumber;
  size: number;
  scaleAnim: Animated.Value;
  shakeAnim: Animated.Value;
  onPress: () => void;
}

/**
 * Renders the tappable Magic 8 Ball asset with shake and pulse animation.
 */
export function MagicBallCard({
  ballNumber,
  size,
  scaleAnim,
  shakeAnim,
  onPress,
}: MagicBallCardProps) {
  const currentAnswer = BALL_ANSWERS[ballNumber];

  const translateX = shakeAnim.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: [-12, 0, 12],
  });

  const rotate = shakeAnim.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-5deg', '0deg', '5deg'],
  });

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Magic 8 Ball showing ${currentAnswer.label}`}
      accessibilityHint="Tap to shake the Magic 8 Ball for a new answer"
      style={({ pressed }) => [styles.pressable, pressed && styles.pressed]}
    >
      <Animated.View
        style={{
          transform: [{ translateX }, { rotate }, { scale: scaleAnim }],
        }}
      >
        <Image
          source={currentAnswer.image}
          style={{ width: size, height: size }}
          resizeMode="contain"
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    borderRadius: 999,
  },
  pressed: {
    opacity: 0.9,
  },
});
