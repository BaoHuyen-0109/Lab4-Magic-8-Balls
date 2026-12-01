import { ImageSourcePropType } from 'react-native';

export type BallNumber = 1 | 2 | 3 | 4 | 5;

export interface BallAnswer {
  id: BallNumber;
  label: string;
  image: ImageSourcePropType;
}

// Metro requires static require() paths so all 5 Magic 8 Ball assets bundle for Expo Go.
export const BALL_ANSWERS: Record<BallNumber, BallAnswer> = {
  1: {
    id: 1,
    label: 'Yes',
    image: require('../../assets/ball1.png'),
  },
  2: {
    id: 2,
    label: 'No',
    image: require('../../assets/ball2.png'),
  },
  3: {
    id: 3,
    label: 'Ask Again Later',
    image: require('../../assets/ball3.png'),
  },
  4: {
    id: 4,
    label: 'The Answer Is Yes',
    image: require('../../assets/ball4.png'),
  },
  5: {
    id: 5,
    label: 'I Have No Idea',
    image: require('../../assets/ball5.png'),
  },
};

export const INITIAL_BALL_NUMBER: BallNumber = 4;

const BALL_IDS: readonly BallNumber[] = [1, 2, 3, 4, 5];

/**
 * Picks a random Magic 8 Ball answer index (1-5), optionally avoiding an immediate repeat.
 */
export function getRandomBallNumber(exclude?: BallNumber): BallNumber {
  const candidates = exclude
    ? BALL_IDS.filter((id) => id !== exclude)
    : BALL_IDS;
  const randomIndex = Math.floor(Math.random() * candidates.length);
  return candidates[randomIndex];
}
