import React, {useEffect, useState} from 'react';
import {BackHandler, StyleSheet, Text, View} from 'react-native';
import {HomeScreen} from './screens/HomeScreen';
import {colors} from './theme/colors';

type Screen = 'home' | 'netflix';

export const App = () => {
  const [screen, setScreen] = useState<Screen>('home');

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen !== 'home') {
        setScreen('home');
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [screen]);

  if (screen === 'netflix') {
    // Placeholder until screen 2 (fake Netflix) is built.
    return (
      <View style={styles.placeholder} testID="netflix-screen">
        <Text style={styles.text}>Fake Netflix (coming next)</Text>
      </View>
    );
  }
  return (
    <HomeScreen onOpenApp={(id) => id === 'netflix' && setScreen('netflix')} />
  );
};

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {color: colors.text, fontSize: 28},
});
