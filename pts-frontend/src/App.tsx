import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Animated, BackHandler, StyleSheet} from 'react-native';
import {HomeScreen} from './screens/HomeScreen';
import {PrimeVideoScreen} from './screens/PrimeVideoScreen';
import {PrimeDetailScreen} from './screens/PrimeDetailScreen';
import {PlayerScreen} from './screens/PlayerScreen';
import {colors} from './theme/colors';

type Screen = 'home' | 'prime' | 'detail' | 'player';
const PARENT: Record<Screen, Screen | null> = {
  home: null,
  prime: 'home',
  detail: 'prime',
  player: 'detail',
};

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
        console.log(`[nav] -> ${next}`);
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
      const parent = PARENT[screen];
      if (parent) {
        go(parent);
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [screen, go]);

  return (
    <Animated.View style={[styles.fill, {opacity}]}>
      {screen === 'home' && (
        <HomeScreen onOpenApp={(id) => id === 'prime' && go('prime')} />
      )}
      {screen === 'prime' && (
        <PrimeVideoScreen onOpenSeries={() => go('detail')} />
      )}
      {screen === 'detail' && <PrimeDetailScreen onPlay={() => go('player')} />}
      {screen === 'player' && <PlayerScreen />}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  fill: {flex: 1, backgroundColor: colors.bg},
});
