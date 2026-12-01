import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MagicBallScreen } from './src/screens/MagicBallScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <MagicBallScreen />
    </SafeAreaProvider>
  );
}
