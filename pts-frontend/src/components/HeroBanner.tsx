import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {FocusPressable} from './FocusPressable';
import {hero} from '../data/home';
import {colors} from '../theme/colors';

export const HeroBanner = () => (
  <View style={styles.wrap}>
    <Text style={styles.title}>{hero.title}</Text>
    <View style={styles.badgeRow}>
      <Text style={styles.brand}>prime</Text>
      <View style={styles.divider} />
      <View>
        <Text style={styles.badge}>{hero.badge}</Text>
        <Text style={styles.badge}>{hero.sub}</Text>
      </View>
    </View>
    <FocusPressable testID="hero-cta" style={styles.cta}>
      <Text style={styles.ctaText}>{hero.cta}</Text>
    </FocusPressable>
  </View>
);

const styles = StyleSheet.create({
  wrap: {paddingTop: 30},
  title: {
    color: '#E8B93C',
    fontSize: 54,
    fontWeight: '900',
    fontStyle: 'italic',
    letterSpacing: 2,
  },
  badgeRow: {flexDirection: 'row', alignItems: 'center', marginTop: 10},
  brand: {color: '#1AA7FF', fontSize: 18, fontWeight: '800'},
  divider: {
    width: 1,
    height: 24,
    backgroundColor: colors.textDim,
    marginHorizontal: 10,
  },
  badge: {color: colors.text, fontSize: 10, fontWeight: '700'},
  cta: {
    marginTop: 18,
    alignSelf: 'flex-start',
    backgroundColor: '#F4F4F4',
    borderRadius: 20,
    paddingHorizontal: 22,
    paddingVertical: 8,
  },
  ctaText: {color: '#111', fontSize: 14, fontWeight: '600'},
});
