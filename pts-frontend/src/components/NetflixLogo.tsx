import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {colors} from '../theme/colors';

// ".NETFLIX": red wordmark with a small dot at the lower left (baseline).
// Dot position is tuned with dotLeft / dotBottom below.
export const NetflixLogo = ({size = 18}: {size?: number}) => {
  const dot = Math.max(3, Math.round(size * 0.22));
  return (
    <View style={styles.row}>
      <View
        style={{
          width: dot,
          height: dot,
          borderRadius: dot / 2,
          backgroundColor: colors.netflixRed,
          marginRight: Math.round(size * 0.12),
          marginBottom: Math.round(size * 0.12),
          alignSelf: 'flex-end',
        }}
      />
      <Text style={[styles.word, {fontSize: size, letterSpacing: size * 0.06}]}>
        NETFLIX
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {flexDirection: 'row', alignItems: 'flex-end'},
  word: {
    color: colors.netflixRed,
    fontWeight: '900',
    includeFontPadding: false,
  },
});
