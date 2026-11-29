import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {FocusPressable} from './FocusPressable';
import {Episode} from '../data/prime';
import {colors} from '../theme/colors';

export const EpisodeCard = ({ep}: {ep: Episode}) => (
  <FocusPressable testID={`episode-${ep.id}`} style={styles.card}>
    <Image source={ep.image} style={styles.image} resizeMode="cover" />
    <Text style={styles.title}>{ep.title}</Text>
    <Text style={styles.desc} numberOfLines={2}>
      {ep.desc}
    </Text>
    <View style={styles.meta}>
      <Text style={styles.badge}>{ep.rating}</Text>
      <Text style={styles.metaText}>{ep.duration}</Text>
      <Text style={styles.metaText}>{ep.date}</Text>
    </View>
  </FocusPressable>
);

const styles = StyleSheet.create({
  card: {
    width: 288,
    marginRight: 14,
    marginBottom: 22,
    padding: 2,
    borderRadius: 8,
  },
  image: {width: '100%', aspectRatio: 16 / 9, borderRadius: 6},
  title: {color: colors.text, fontSize: 12, fontWeight: '800', marginTop: 8},
  desc: {color: colors.textDim, fontSize: 10, marginTop: 4, lineHeight: 14},
  meta: {flexDirection: 'row', alignItems: 'center', marginTop: 6},
  badge: {
    color: colors.textDim,
    fontSize: 9,
    fontWeight: '700',
    backgroundColor: '#2A2F3A',
    paddingHorizontal: 4,
    borderRadius: 3,
    marginRight: 8,
  },
  metaText: {color: colors.textDim, fontSize: 9, marginRight: 8},
});
