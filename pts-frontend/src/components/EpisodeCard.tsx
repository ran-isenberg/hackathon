import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {FocusPressable} from './FocusPressable';
import {Episode} from '../data/prime';
import {colors} from '../theme/colors';

export const EpisodeCard = ({
  ep,
  onPress,
}: {
  ep: Episode;
  onPress?: () => void;
}) => (
  <FocusPressable
    testID={`episode-${ep.id}`}
    onPress={onPress}
    style={styles.card}>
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
    width: 267,
    marginRight: 12,
    marginBottom: 20,
    padding: 2,
    borderRadius: 12,
  },
  image: {width: 259, height: 146, borderRadius: 10},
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
    marginRight: 12,
  },
  metaText: {color: colors.textDim, fontSize: 9, marginRight: 8},
});
