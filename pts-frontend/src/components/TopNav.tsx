import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {FocusPressable} from './FocusPressable';
import {navItems} from '../data/home';
import {colors} from '../theme/colors';

export const TopNav = () => (
  <View style={styles.bar}>
    <View style={styles.icons}>
      {navItems.map((n) => (
        <FocusPressable
          key={n.id}
          testID={`nav-${n.id}`}
          accessibilityLabel={n.label}
          style={[styles.icon, n.id === 'home' && styles.selected]}>
          <Text style={styles.glyph}>{n.glyph}</Text>
        </FocusPressable>
      ))}
    </View>
    <Text style={styles.logo}>fire tv</Text>
  </View>
);

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  icons: {flexDirection: 'row', alignItems: 'center'},
  icon: {
    width: 34,
    height: 34,
    borderRadius: 8,
    marginRight: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selected: {backgroundColor: colors.navFocus},
  glyph: {color: colors.text, fontSize: 18},
  logo: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
    backgroundColor: 'rgba(6,8,13,0.6)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    overflow: 'hidden',
  },
});
