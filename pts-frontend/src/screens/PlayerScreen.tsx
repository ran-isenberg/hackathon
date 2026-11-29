import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import {postWatchEvent} from '../api/events';
import {seriesTitle} from '../data/prime';

// Blank for now: the video player will be added here later.
// On entry, report the watch event to the backend.
export const PlayerScreen = () => {
  useEffect(() => {
    postWatchEvent({show: seriesTitle, season: 1, episode: 1});
  }, []);
  return <View style={styles.root} testID="player-screen" />;
};

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: '#000'},
});
