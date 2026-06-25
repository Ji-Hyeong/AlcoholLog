import { Check, X } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fonts, radius, spacing } from '@/theme/tokens';

interface ChipProps {
  label: string;
  selected?: boolean;
  removable?: boolean;
  onPress?: () => void;
}

export function Chip({ label, selected, removable, onPress }: ChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.chip,
        selected && styles.selected,
        pressed && styles.pressed,
      ]}>
      {selected && !removable ? <Check size={14} color={colors.white} /> : null}
      <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
      {removable ? <X size={14} color={selected ? colors.white : colors.muted} /> : null}
    </Pressable>
  );
}

export function ChipRow({ children }: { children: ReactNode }) {
  return <View style={styles.row}>{children}</View>;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    minHeight: 38,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  selected: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  label: {
    color: colors.ink,
    fontFamily: fonts.medium,
    fontSize: 13,
  },
  selectedLabel: {
    color: colors.white,
  },
  pressed: {
    opacity: 0.72,
  },
});
