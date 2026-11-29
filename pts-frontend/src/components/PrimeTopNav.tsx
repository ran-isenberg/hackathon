import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {FocusPressable} from './FocusPressable';
import {primeNav} from '../data/prime';
import {colors} from '../theme/colors';

export const PrimeTopNav = () => (
  <View style={styles.bar}>
    <View style={styles.left}>
      <Text style={styles.brand}>prime video</Text>
      {primeNav.map((n) => (
        <FocusPressable key={n} testID={`prime-nav-${n}`} style={styles.item}>
          <Text style={styles.itemText}>{n}</Text>
        </FocusPressable>
      ))}
      <View style={styles.divider} />
      <Text style={styles.primeWord}>prime</Text>
      <Text style={styles.itemText}> ⊞ Subscriptions ▭ Store</Text>
    </View>
    <View style={styles.right}>
      <Text style={styles.glyph}>⌕</Text>
      <Text style={styles.glyph}>⠿</Text>
      <Text style={styles.glyph}>▯</Text>
      <View style={styles.avatar} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  bar: {
    height: 38,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  left: {flexDirection: 'row', alignItems: 'center'},
  brand: {color: colors.text, fontSize: 11, fontWeight: '800', marginRight: 14},
  item: {paddingHorizontal: 7, paddingVertical: 3, borderRadius: 6},
  itemText: {color: colors.text, fontSize: 10, fontWeight: '600'},
  divider: {
    width: 1,
    height: 16,
    backgroundColor: colors.textDim,
    marginHorizontal: 8,
  },
  primeWord: {color: '#1AA7FF', fontSize: 13, fontWeight: '800'},
  right: {flexDirection: 'row', alignItems: 'center'},
  glyph: {color: colors.text, fontSize: 14, marginLeft: 12},
  avatar: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#3FA7D6',
    marginLeft: 12,
  },
});
