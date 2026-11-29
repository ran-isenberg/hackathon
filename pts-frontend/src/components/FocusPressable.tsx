import React, {useState} from 'react';
import {Pressable, StyleProp, StyleSheet, ViewStyle} from 'react-native';
import {colors} from '../theme/colors';

interface Props {
  style?: StyleProp<ViewStyle>;
  focusedStyle?: StyleProp<ViewStyle>;
  onPress?: () => void;
  testID?: string;
  accessibilityLabel?: string;
  hasTVPreferredFocus?: boolean;
  children: React.ReactNode;
}

// Pressable that shows the Fire TV focus look: slight scale-up + white border.
export const FocusPressable = ({
  style,
  focusedStyle,
  children,
  ...rest
}: Props) => {
  const [focused, setFocused] = useState(false);
  return (
    <Pressable
      {...rest}
      accessibilityRole="button"
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={[
        styles.base,
        style,
        focused && styles.focused,
        focused && focusedStyle,
      ]}>
      {children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {borderWidth: 2, borderColor: 'transparent'},
  focused: {borderColor: colors.focusBorder, transform: [{scale: 1.08}]},
});
