import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {FocusPressable} from './FocusPressable';
import {posters} from '../data/home';
import {colors} from '../theme/colors';

export const PosterRow = () => (
  <View style={styles.row}>
    {posters.map((p) => (
      <FocusPressable
        key={p.id}
        testID={`poster-${p.id}`}
        accessibilityLabel={p.title}
        style={[styles.poster, {backgroundColor: p.color}]}>
        <View style={styles.shade} />
        <Text style={styles.title}>{p.title}</Text>
      </FocusPressable>
    ))}
  </View>
);

const styles = StyleSheet.create({
  row: {flexDirection: 'row'},
  poster: {
    width: 160,
    height: 90,
    borderRadius: 8,
    marginRight: 10,
    justifyContent: 'flex-end',
    padding: 8,
    overflow: 'hidden',
  },
  shade: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
    opacity: 0.25,
  },
  title: {color: colors.text, fontSize: 12, fontWeight: '800'},
});
