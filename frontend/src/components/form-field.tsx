import type { PropsWithChildren } from 'react';
import { StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';

import { colors, fonts, radius, spacing } from '@/theme/tokens';

interface FieldProps extends TextInputProps {
  label: string;
  error?: string;
}

export function FormField({ label, error, style, ...props }: FieldProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...props}
        placeholderTextColor={colors.muted}
        style={[styles.input, props.multiline && styles.multiline, error && styles.errorInput, style]}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

export function FieldGroup({ children }: PropsWithChildren) {
  return <View style={styles.group}>{children}</View>;
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
  group: {
    gap: spacing.lg,
  },
  label: {
    color: colors.ink,
    fontFamily: fonts.medium,
    fontSize: 14,
  },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    color: colors.ink,
    fontFamily: fonts.body,
    fontSize: 15,
  },
  multiline: {
    minHeight: 108,
    paddingTop: spacing.md,
    textAlignVertical: 'top',
  },
  errorInput: {
    borderColor: colors.danger,
  },
  error: {
    color: colors.danger,
    fontFamily: fonts.body,
    fontSize: 12,
  },
});
