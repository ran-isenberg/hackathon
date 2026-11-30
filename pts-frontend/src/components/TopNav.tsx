import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {FocusPressable} from './FocusPressable';
import {navItems} from '../data/home';
import {colors} from '../theme/colors';

const GLOW_LAYERS = [1, 2, 3, 4, 5, 6, 7, 8];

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
    <View style={styles.logoWrap}>
      {/* Feathered dark glow: stacked translucent layers so no hard edge shows */}
      {GLOW_LAYERS.map((i) => (
        <View
          key={i}
          style={[
            styles.glow,
            {
              left: -i * 7,
              right: -i * 7,
              top: -i * 4,
              bottom: -i * 4,
              borderRadius: 40,
            },
          ]}
        />
      ))}
      <Text style={styles.logo}>fire tv</Text>
    </View>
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
  logoWrap: {paddingHorizontal: 14, paddingVertical: 4},
  glow: {
    position: 'absolute',
    backgroundColor: 'rgb(6,8,13)',
    opacity: 0.1,
  },
  logo: {color: colors.text, fontSize: 18, fontWeight: '700'},
});
