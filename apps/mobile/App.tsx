import React, { useState } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { colors } from './src/theme/colors';
import { useAppFonts } from './src/theme/useAppFonts';
import { HomeScreen } from './src/screens/HomeScreen';
import { ModeSelectScreen } from './src/screens/ModeSelectScreen';
import { PlayScreen } from './src/screens/PlayScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { listModes } from './src/core/registry';
import { useMatchSession } from './src/core/useMatchSession';
import { GameMode } from './src/shared/gameMode';

type Screen = 'home' | 'modes' | 'play' | 'profile';

export default function App() {
  const fontsLoaded = useAppFonts();
  const [screen, setScreen] = useState<Screen>('home');
  const { match, roundsPerMatch, start, answer, next, reset } = useMatchSession();

  if (!fontsLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  const handleSelectMode = (mode: GameMode<any>) => {
    start(mode);
    setScreen('play');
  };

  const handlePlayAgain = () => {
    if (match) start(match.mode);
  };

  const handleExitMatch = () => {
    reset();
    setScreen('home');
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      {screen === 'home' && (
        <HomeScreen onStart={() => setScreen('modes')} onProfile={() => setScreen('profile')} />
      )}
      {screen === 'modes' && (
        <ModeSelectScreen modes={listModes()} onSelect={handleSelectMode} onBack={() => setScreen('home')} />
      )}
      {screen === 'play' && match && (
        <PlayScreen
          match={match}
          roundsPerMatch={roundsPerMatch}
          onAnswer={answer}
          onNext={next}
          onPlayAgain={handlePlayAgain}
          onExit={handleExitMatch}
        />
      )}
      {screen === 'profile' && <ProfileScreen onBack={() => setScreen('home')} />}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  loading: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
