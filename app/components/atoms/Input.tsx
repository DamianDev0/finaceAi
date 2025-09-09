import React from 'react';
import { StyleSheet, TextInput, TextInputProps } from 'react-native';
import { useTheme } from '../../theme';

export const Input: React.FC<TextInputProps> = ({ style, ...rest }) => {
  const { colors, typography, spacing, sizes } = useTheme();

  return (
    <TextInput
      placeholderTextColor={colors.muted}
      style={[
        styles.input,
        {
          color: colors.text,
          backgroundColor: colors.inputBackground,
          borderColor: colors.border,
          padding: spacing.sm,
          borderRadius: sizes.radius,
          fontFamily: typography.fonts.regular,
          fontSize: typography.sizes.md,
        },
        style,
      ]}
      {...rest}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
  },
});
