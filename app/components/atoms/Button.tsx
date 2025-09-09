import React from 'react';
import { Pressable, PressableProps, StyleSheet, Text } from 'react-native';
import { useTheme } from '../../theme';

interface Props extends PressableProps {
  title: string;
}

export const Button: React.FC<Props> = ({ title, style, ...rest }) => {
  const { colors, typography, spacing, sizes } = useTheme();

  return (
    <Pressable
      style={[
        styles.button,
        {
          backgroundColor: colors.primary,
          padding: spacing.md,
          borderRadius: sizes.radius,
        },
        style,
      ]}
      {...rest}
    >
      <Text
        style={{
          color: colors.onPrimary,
          fontFamily: typography.fonts.medium,
          fontSize: typography.sizes.md,
        }}
      >
        {title}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
