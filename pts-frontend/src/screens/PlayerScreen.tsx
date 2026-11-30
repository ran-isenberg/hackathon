import React, {useEffect, useState} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {postWatchEvent} from '../api/events';
import {seriesTitle} from '../data/prime';
import {FRAME_MS, frames} from '../assets/frames';

// Full-screen clip. Vega's Image loads animated GIFs but does not animate them
// ("Animated Image loaded but corresponding callback not implemented"), so the
// GIF is pre-split into JPEG frames and played back with a timer.
export const PlayerScreen = () => {
  const [i, setI] = useState(0);

  useEffect(() => {
    console.log(`[player] mount (frames=${frames.length})`);
    postWatchEvent({show: seriesTitle, season: 1, episode: 1});
    const t = setInterval(() => setI((n) => (n + 1) % frames.length), FRAME_MS);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (i === 0 || i % 60 === 0) {
      console.log(`[player] frame ${i}`);
    }
  }, [i]);

  return (
    <View style={styles.root} testID="player-screen">
      <Image
        source={frames[i]}
        style={styles.clip}
        resizeMode="contain"
        fadeDuration={0}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: '#000'},
  clip: {width: '100%', height: '100%'},
});
