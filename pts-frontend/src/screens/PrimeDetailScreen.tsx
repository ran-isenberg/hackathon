import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import {PrimeTopNav} from '../components/PrimeTopNav';
import {FocusPressable} from '../components/FocusPressable';
import {seriesTitle, primeTabs} from '../data/prime';
import {colors} from '../theme/colors';

const icons = ['+', '▲', '▼', '⤴', '⤓'];

// Fake Prime Video series detail page (opened from Episode 1).
export const PrimeDetailScreen = ({onPlay}: {onPlay: () => void}) => (
  <View style={styles.root} testID="prime-detail-screen">
    <Image
      source={require('../assets/detail_bg.jpg')}
      style={styles.bg}
      resizeMode="cover"
    />
    <PrimeTopNav />

    <View style={styles.left}>
      <Text style={styles.primeLogo}>prime</Text>
      <Text style={styles.title}>{seriesTitle}</Text>
      <View style={styles.iconRow}>
        {icons.map((g) => (
          <FocusPressable key={g} style={styles.icon}>
            <Text style={styles.iconText}>{g}</Text>
          </FocusPressable>
        ))}
      </View>
      <FocusPressable
        testID="detail-play"
        onPress={onPlay}
        hasTVPreferredFocus
        style={[styles.btn, styles.playBtn]}>
        <Text style={styles.playText}>▶ Play S1 E1</Text>
      </FocusPressable>
      <FocusPressable style={[styles.btn, styles.grayBtn]}>
        <Text style={styles.btnText}>Go ad free</Text>
      </FocusPressable>
      <FocusPressable style={[styles.btn, styles.grayBtn]}>
        <Text style={styles.btnText}>More ways to watch</Text>
      </FocusPressable>
      <Text style={styles.included}>● Included with Prime</Text>
      <Text style={styles.terms}>Terms apply</Text>
      <Text style={styles.redeem}>Redeem a gift card or promotion code</Text>
      <FocusPressable style={styles.season}>
        <Text style={styles.btnText}>Season 1 ⌄</Text>
      </FocusPressable>
    </View>

    <View style={styles.right}>
      <Text style={styles.award}>
        15x Emmy-winner starring Hugh Bonneville, dry wit included
      </Text>
      <Text style={styles.desc}>
        After a tragedy at sea claims the life of the presumed heir, Lord
        Crawley is faced with the possibility that the house he's loved his
        whole life might someday belong to a distant cousin he's never met. Will
        the fate of Downton and its family be resolved?
      </Text>
      <Text style={styles.meta}>
        Drama • Historical • Melodramatic IMDb 8.7/10 2011 6 seasons
      </Text>
      <Text style={styles.meta}>
        Cast: Huge Bonneville, Michelle Dockery, Maggie Smith
      </Text>
      <Text style={styles.rating}>TV-14</Text>
    </View>

    <View style={styles.tabs}>
      {primeTabs.map((t, i) => (
        <Text key={t} style={[styles.tab, i === 0 && styles.tabActive]}>
          {t}
        </Text>
      ))}
    </View>
  </View>
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
    paddingTop: 6,
  },
  bg: {...StyleSheet.absoluteFillObject, width: '100%', height: '100%'},
  left: {position: 'absolute', left: 30, top: 44, width: 290},
  primeLogo: {color: '#1AA7FF', fontSize: 18, fontWeight: '800'},
  title: {color: colors.text, fontSize: 30, fontWeight: '700', marginTop: 4},
  iconRow: {flexDirection: 'row', marginTop: 58, marginBottom: 12},
  icon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 10,
    borderColor: '#9AA0AA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {color: colors.text, fontSize: 14},
  btn: {
    height: 36,
    borderRadius: 6,
    justifyContent: 'center',
    paddingHorizontal: 14,
    marginBottom: 9,
  },
  playBtn: {backgroundColor: '#F4F4F4'},
  playText: {color: '#111', fontSize: 13, fontWeight: '700'},
  grayBtn: {backgroundColor: 'rgba(90,96,108,0.75)'},
  btnText: {color: colors.text, fontSize: 12, fontWeight: '600'},
  included: {color: colors.text, fontSize: 9, marginTop: 2},
  terms: {color: colors.textDim, fontSize: 8, marginTop: 2},
  redeem: {
    color: colors.text,
    fontSize: 9,
    textDecorationLine: 'underline',
    marginTop: 12,
    marginBottom: 8,
  },
  season: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(90,96,108,0.75)',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  right: {position: 'absolute', left: 340, top: 292, width: 560},
  award: {color: '#3DDC97', fontSize: 10, fontWeight: '700', marginBottom: 8},
  desc: {color: colors.text, fontSize: 11, lineHeight: 16, marginBottom: 8},
  meta: {color: colors.textDim, fontSize: 9, marginBottom: 5},
  rating: {
    alignSelf: 'flex-start',
    color: colors.textDim,
    fontSize: 8,
    fontWeight: '700',
    backgroundColor: '#2A2F3A',
    paddingHorizontal: 4,
    borderRadius: 3,
  },
  tabs: {position: 'absolute', left: 30, bottom: 6, flexDirection: 'row'},
  tab: {
    color: colors.textDim,
    fontSize: 11,
    fontWeight: '700',
    marginRight: 22,
  },
  tabActive: {color: colors.text},
});
