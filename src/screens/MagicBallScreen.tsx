import React, { useCallback, useRef, useState } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { MagicBallCard } from '../components/MagicBallCard';
import {
  BALL_ANSWERS,
  BallNumber,
  INITIAL_BALL_NUMBER,
  getRandomBallNumber,
} from '../constants/ballAssets';

const SURFACE_BG = '#F8F5FC';
const APP_BAR_BG = '#F1ECF8';
const PRIMARY_BLUE = '#1D5BD6';
const PRIMARY_BLUE_PRESSED = '#1546AD';

/**
 * Main Lab 4 screen displaying the Magic 8 Ball and button to reveal random answers.
 */
export function MagicBallScreen() {
  const [ballNumber, setBallNumber] = useState<BallNumber>(INITIAL_BALL_NUMBER);

  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const ballSize = Math.min(Math.floor(width * 0.78), Math.floor(height * 0.42), 320);

  const scaleAnim = useRef(new Animated.Value(1)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;

  const animateBall = useCallback(() => {
    scaleAnim.stopAnimation();
    shakeAnim.stopAnimation();
    scaleAnim.setValue(1);
    shakeAnim.setValue(0);

    Animated.parallel([
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.92,
          duration: 85,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 5,
          tension: 170,
          useNativeDriver: true,
        }),
      ]),
      Animated.sequence([
        Animated.timing(shakeAnim, {
          toValue: -1,
          duration: 60,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 1,
          duration: 75,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: -0.55,
          duration: 70,
          useNativeDriver: true,
        }),
        Animated.timing(shakeAnim, {
          toValue: 0,
          duration: 75,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, [scaleAnim, shakeAnim]);

  const handleAskBall = useCallback(() => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }

    setBallNumber((current) => getRandomBallNumber(current));
    animateBall();
  }, [animateBall]);

  const currentAnswer = BALL_ANSWERS[ballNumber];

  return (
    <View style={styles.screen}>
      <View style={[styles.appBar, { paddingTop: insets.top }]}>
        <View style={styles.appBarContent}>
          <Text style={styles.appBarTitle}>Ask Me Anything</Text>
        </View>
      </View>

      <View
        style={[
          styles.body,
          {
            paddingBottom: Math.max(insets.bottom, 16),
            paddingLeft: Math.max(insets.left, 24),
            paddingRight: Math.max(insets.right, 24),
          },
        ]}
      >
        <View style={styles.ballWrapper}>
          <MagicBallCard
            ballNumber={ballNumber}
            size={ballSize}
            scaleAnim={scaleAnim}
            shakeAnim={shakeAnim}
            onPress={handleAskBall}
          />
        </View>

        <View style={styles.answerBadge}>
          <Text style={styles.answerBadgeText}>{currentAnswer.label}</Text>
        </View>

        <Pressable
          onPress={handleAskBall}
          accessibilityRole="button"
          accessibilityLabel="Ask Magic 8 Ball"
          style={({ pressed }) => [
            styles.askButton,
            pressed && styles.askButtonPressed,
          ]}
        >
          <Text style={styles.askButtonText}>Ask Magic 8 Ball</Text>
        </Pressable>

        <Text style={styles.hintText}>Tap the ball or button for an answer</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: SURFACE_BG,
  },
  appBar: {
    backgroundColor: APP_BAR_BG,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#DFD7EB',
  },
  appBarContent: {
    height: 56,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  appBarTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1C1B1F',
    letterSpacing: 0.15,
  },
  body: {
    flex: 1,
    backgroundColor: SURFACE_BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ballWrapper: {
    marginBottom: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  answerBadge: {
    backgroundColor: '#E8EEFF',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 9,
    marginBottom: 24,
  },
  answerBadgeText: {
    fontSize: 15,
    fontWeight: '600',
    color: PRIMARY_BLUE_PRESSED,
  },
  askButton: {
    backgroundColor: PRIMARY_BLUE,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 14,
    minWidth: 200,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.18,
    shadowRadius: 5,
    elevation: 4,
  },
  askButtonPressed: {
    backgroundColor: PRIMARY_BLUE_PRESSED,
    transform: [{ scale: 0.97 }],
  },
  askButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  hintText: {
    marginTop: 14,
    fontSize: 13,
    color: '#6E6A78',
  },
});
