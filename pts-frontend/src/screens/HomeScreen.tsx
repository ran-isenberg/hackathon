import React from 'react';
import {Image, StyleSheet, View} from 'react-native';
import {TopNav} from '../components/TopNav';
import {HeroBanner} from '../components/HeroBanner';
import {PosterRow} from '../components/PosterRow';
import {AppRow} from '../components/AppRow';
import {colors} from '../theme/colors';

interface Props {
  onOpenApp: (id: string) => void;
}

export const HomeScreen = ({onOpenApp}: Props) => (
  <View style={styles.root} testID="home-screen">
    {/* Full-bleed photo on the right, fading to dark on the left/bottom */}
    <Image
      source={require('../assets/home_bg.jpg')}
      style={styles.backdrop}
      resizeMode="cover"
    />
    <TopNav />
    <HeroBanner />
    <View style={styles.rows}>
      <PosterRow />
      <View style={styles.gap} />
      <AppRow onOpenApp={onOpenApp} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 30,
    paddingTop: 20,
  },
  backdrop: {...StyleSheet.absoluteFillObject, width: '100%', height: '100%'},
  rows: {position: 'absolute', left: 30, top: 300},
  gap: {height: 14},
});
