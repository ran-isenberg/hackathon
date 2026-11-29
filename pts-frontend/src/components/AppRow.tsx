import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {FocusPressable} from './FocusPressable';
import {NetflixLogo} from './NetflixLogo';
import {apps} from '../data/home';

interface Props {
  onOpenApp: (id: string) => void;
}

export const AppRow = ({onOpenApp}: Props) => (
  <View style={styles.row}>
    {apps.map((a) => (
      <FocusPressable
        key={a.id}
        testID={`app-${a.id}`}
        accessibilityLabel={a.name}
        onPress={() => onOpenApp(a.id)}
        style={[styles.tile, {backgroundColor: a.bg}]}>
        {a.id === 'netflix' ? (
          <NetflixLogo size={14} />
        ) : (
          <Text style={[styles.name, {color: a.fg}]}>{a.name}</Text>
        )}
      </FocusPressable>
    ))}
  </View>
);

const styles = StyleSheet.create({
  row: {flexDirection: 'row'},
  tile: {
    width: 80,
    height: 46,
    borderRadius: 8,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {fontSize: 11, fontWeight: '800'},
});
