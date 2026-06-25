import type { PropsWithChildren } from 'react';
import { StyleSheet, Text, type TextProps } from 'react-native';

import { colors, fonts } from '@/theme/tokens';

export function DisplayText({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.display, style]} />;
}

export function SectionTitle({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.section, style]} />;
}

export function BodyText({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.body, style]} />;
}

export function MetaText({ style, ...props }: TextProps) {
  return <Text {...props} style={[styles.meta, style]} />;
}

export function Eyebrow({ children }: PropsWithChildren) {
  return <Text style={styles.eyebrow}>{children}</Text>;
}

const styles = StyleSheet.create({
  display: {
    color: colors.ink,
    fontFamily: fonts.display,
    fontSize: 30,
    lineHeight: 40,
  },
  section: {
    color: colors.ink,
    fontFamily: fonts.bold,
    fontSize: 18,
    lineHeight: 26,
  },
  body: {
    color: colors.ink,
    fontFamily: fonts.body,
    fontSize: 15,
    lineHeight: 23,
  },
  meta: {
    color: colors.muted,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 18,
  },
  eyebrow: {
    color: colors.primary,
    fontFamily: fonts.bold,
    fontSize: 12,
    lineHeight: 18,
  },
});
