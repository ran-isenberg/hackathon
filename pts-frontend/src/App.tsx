import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Animated, BackHandler, StyleSheet} from 'react-native';
import {HomeScreen} from './screens/HomeScreen';
import {PrimeVideoScreen} from './screens/PrimeVideoScreen';
import {colors} from './theme/colors';

type Screen = 'home' | 'prime';

const FADE_OUT_MS = 220;
const FADE_IN_MS = 320;

export const App = () => {
  const [screen, setScreen] = useState<Screen>('home');
  const opacity = useRef(new Animated.Value(1)).current;
  const busy = useRef(false);

  // Fade out -> swap screen -> fade in.
  const go = useCallback(
    (next: Screen) => {
      if (busy.current) {
        return;
      }
      busy.current = true;
      Animated.timing(opacity, {
        toValue: 0,
        duration: FADE_OUT_MS,
        useNativeDriver: true,
      }).start(() => {
        setScreen(next);
        Animated.timing(opacity, {
          toValue: 1,
          duration: FADE_IN_MS,
          useNativeDriver: true,
        }).start(() => {
          busy.current = false;
        });
      });
    },
    [opacity],
  );

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen !== 'home') {
        go('home');
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [screen, go]);

  return (
    <Animated.View style={[styles.fill, {opacity}]}>
      {screen === 'home' ? (
        <HomeScreen onOpenApp={(id) => id === 'prime' && go('prime')} />
      ) : (
        <PrimeVideoScreen />
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  fill: {flex: 1, backgroundColor: colors.bg},
});
