import { useQuery } from '@tanstack/react-query';
import { CalendarDays, MapPin, MessageCircleMore, Users, Wine } from 'lucide-react-native';
import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Chip, ChipRow } from '@/components/chip';
import { Screen } from '@/components/screen';
import { BodyText, DisplayText, Eyebrow, SectionTitle } from '@/components/typography';
import { api } from '@/lib/api-client';
import { useConnection } from '@/providers/app-providers';
import { colors, radius, spacing } from '@/theme/tokens';

export default function SessionDetailScreen() {
  const params = useLocalSearchParams<{ id: string }>();
  const { baseUrl, userId } = useConnection();
  const sessionId = Number(params.id);
  const sessionQuery = useQuery({
    queryKey: ['session', baseUrl, userId, sessionId],
    queryFn: () => api.getSession(baseUrl, requireUserId(userId), sessionId),
    enabled: Number.isFinite(sessionId) && Boolean(userId),
  });

  if (sessionQuery.isLoading) {
    return (
      <Screen>
        <BodyText>기록을 불러오고 있어요.</BodyText>
      </Screen>
    );
  }

  if (!sessionQuery.data) {
    return (
      <Screen>
        <BodyText>기록을 찾을 수 없어요.</BodyText>
      </Screen>
    );
  }

  const session = sessionQuery.data;

  return (
    <Screen>
      <View style={styles.hero}>
        <Eyebrow>{session.sessionDate}</Eyebrow>
        <DisplayText>{session.title}</DisplayText>
        <BodyText style={styles.purpose}>{session.purpose}</BodyText>
      </View>

      <View style={styles.metaPanel}>
        <MetaRow icon={CalendarDays} text={timeSlotLabel(session.timeSlot)} />
        {session.placeName ? <MetaRow icon={MapPin} text={session.placeName} /> : null}
        {session.mainDrink ? <MetaRow icon={Wine} text={session.mainDrink} /> : null}
      </View>

      <View style={styles.section}>
        <SectionTitle>함께한 친구</SectionTitle>
        <ChipRow>
          {session.friends.map((friend) => (
            <Chip key={friend.id} label={friend.name} selected />
          ))}
        </ChipRow>
      </View>

      {session.nextConversation ? (
        <View style={styles.highlight}>
          <MessageCircleMore size={23} color={colors.primary} />
          <View style={styles.highlightCopy}>
            <SectionTitle>다시 꺼낼 이야기</SectionTitle>
            <BodyText>{session.nextConversation}</BodyText>
          </View>
        </View>
      ) : null}

      {session.memo ? (
        <View style={styles.section}>
          <SectionTitle>기억</SectionTitle>
          <BodyText style={styles.memo}>{session.memo}</BodyText>
        </View>
      ) : null}

      {session.hashtags.length || session.moodTags.length ? (
        <View style={styles.section}>
          <SectionTitle>태그</SectionTitle>
          <ChipRow>
            {[...session.hashtags, ...session.moodTags].map((tag) => (
              <Chip key={tag} label={`#${tag}`} />
            ))}
          </ChipRow>
        </View>
      ) : null}
    </Screen>
  );
}

function MetaRow({ icon: Icon, text }: { icon: typeof Users; text: string }) {
  return (
    <View style={styles.metaRow}>
      <Icon size={18} color={colors.accent} />
      <BodyText>{text}</BodyText>
    </View>
  );
}

function requireUserId(userId: number | null): number {
  if (!userId) throw new Error('사용자 연결이 필요합니다.');
  return userId;
}

function timeSlotLabel(value: string): string {
  return { AFTERNOON: '오후', EVENING: '저녁', NIGHT: '밤', DAWN: '새벽' }[value] ?? value;
}

const styles = StyleSheet.create({
  hero: {
    gap: spacing.sm,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  purpose: {
    color: colors.muted,
  },
  metaPanel: {
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.soft,
    gap: spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  section: {
    gap: spacing.md,
    paddingTop: spacing.xl,
  },
  highlight: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.lg,
    marginTop: spacing.xl,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  highlightCopy: {
    flex: 1,
    gap: spacing.sm,
  },
  memo: {
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
});
