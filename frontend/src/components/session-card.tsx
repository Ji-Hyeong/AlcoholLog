import { CalendarDays, MapPin, Users } from 'lucide-react-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { BodyText, MetaText, SectionTitle } from '@/components/typography';
import { colors, radius, spacing } from '@/theme/tokens';
import type { DrinkingSessionResponse, TimeSlot } from '@/types/api';

const slotLabels: Record<TimeSlot, string> = {
  AFTERNOON: '오후',
  EVENING: '저녁',
  NIGHT: '밤',
  DAWN: '새벽',
};

export function SessionCard({
  session,
  onPress,
}: {
  session: DrinkingSessionResponse;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.top}>
        <View style={styles.dateBadge}>
          <MetaText style={styles.dateText}>{session.sessionDate.slice(5).replace('-', '.')}</MetaText>
        </View>
        <View style={styles.heading}>
          <SectionTitle numberOfLines={1}>{session.title}</SectionTitle>
          <BodyText numberOfLines={2} style={styles.purpose}>
            {session.purpose}
          </BodyText>
        </View>
      </View>
      <View style={styles.metaRow}>
        <CalendarDays size={15} color={colors.muted} />
        <MetaText>{slotLabels[session.timeSlot]}</MetaText>
        {session.placeName ? (
          <>
            <MapPin size={15} color={colors.muted} />
            <MetaText numberOfLines={1} style={styles.flexText}>
              {session.placeName}
            </MetaText>
          </>
        ) : null}
      </View>
      <View style={styles.metaRow}>
        <Users size={15} color={colors.accent} />
        <MetaText style={styles.friendText}>
          {session.friends.map((friend) => friend.name).join(', ')}
        </MetaText>
      </View>
      {session.hashtags.length ? (
        <MetaText style={styles.tags}>
          {session.hashtags.slice(0, 3).map((tag) => `#${tag}`).join('  ')}
        </MetaText>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    gap: spacing.md,
  },
  pressed: {
    opacity: 0.76,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  dateBadge: {
    width: 48,
    height: 48,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.soft,
  },
  dateText: {
    color: colors.primaryDark,
    fontFamily: 'NotoSansKRBold',
  },
  heading: {
    flex: 1,
    gap: spacing.xs,
  },
  purpose: {
    color: colors.muted,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  flexText: {
    flex: 1,
  },
  friendText: {
    color: colors.accent,
  },
  tags: {
    color: colors.primary,
  },
});
