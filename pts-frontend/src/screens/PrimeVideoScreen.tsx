import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {PrimeTopNav} from '../components/PrimeTopNav';
import {EpisodeCard} from '../components/EpisodeCard';
import {FocusPressable} from '../components/FocusPressable';
import {episodes, primeTabs} from '../data/prime';
import {colors} from '../theme/colors';

// Fake Prime Video: starts on the Episodes tab of a series page.
export const PrimeVideoScreen = ({
  onOpenSeries,
}: {
  onOpenSeries: () => void;
}) => (
  <View style={styles.root} testID="prime-screen">
    <View style={styles.header}>
      <PrimeTopNav />
      <View style={styles.tabs}>
        {primeTabs.map((t, i) => (
          <FocusPressable key={t} testID={`prime-tab-${t}`} style={styles.tab}>
            <Text style={[styles.tabText, i === 0 && styles.tabActive]}>
              {t}
            </Text>
            {i === 0 && <View style={styles.underline} />}
          </FocusPressable>
        ))}
      </View>
    </View>
    <Text style={styles.count}>{episodes.length} episodes</Text>
    <ScrollView contentContainerStyle={styles.grid}>
      {episodes.map((ep) => (
        <EpisodeCard
          key={ep.id}
          ep={ep}
          onPress={ep.id === 'e1' ? onOpenSeries : undefined}
        />
      ))}
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  header: {backgroundColor: '#161B25', borderRadius: 8},
  tabs: {flexDirection: 'row', paddingHorizontal: 8, paddingBottom: 4},
  tab: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 8,
    borderRadius: 6,
  },
  tabText: {color: colors.textDim, fontSize: 11, fontWeight: '700'},
  tabActive: {color: colors.text},
  underline: {height: 2, backgroundColor: colors.text, marginTop: 3},
  count: {
    color: colors.textDim,
    fontSize: 11,
    marginTop: 14,
    marginBottom: 10,
    marginLeft: 8,
  },
  grid: {flexDirection: 'row', flexWrap: 'wrap', paddingLeft: 8},
});
