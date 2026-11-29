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
    {/* Blurred backdrop + one sharp window (right side of the hero) */}
    <Image
      source={require('../assets/home_bg_blur.jpg')}
      style={styles.backdrop}
      resizeMode="cover"
    />
    <Image
      source={require('../assets/home_photo.jpg')}
      style={styles.photo}
      resizeMode="cover"
      testID="home-photo"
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
  photo: {
    position: 'absolute',
    left: '48.5%',
    top: '11.4%',
    width: '48%',
    aspectRatio: 2.14,
    borderRadius: 14,
  },
  rows: {position: 'absolute', left: 30, top: 300},
  gap: {height: 14},
});
