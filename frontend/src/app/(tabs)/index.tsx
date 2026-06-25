import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Plus } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { PrimaryButton } from '@/components/buttons';
import { ConnectionRequired } from '@/components/connection-state';
import { Screen } from '@/components/screen';
import { SessionCard } from '@/components/session-card';
import { BodyText, DisplayText, Eyebrow, MetaText, SectionTitle } from '@/components/typography';
import { api } from '@/lib/api-client';
import { useConnection } from '@/providers/app-providers';
import { colors, radius, spacing } from '@/theme/tokens';

export default function HomeScreen() {
  return (
    <Screen>
      <ConnectionRequired>
        <HomeContent />
      </ConnectionRequired>
    </Screen>
  );
}

function HomeContent() {
  const router = useRouter();
  const { baseUrl, userId } = useConnection();
  const sessionsQuery = useQuery({
    queryKey: ['sessions', baseUrl, userId],
    queryFn: () => api.getSessions(baseUrl, requireUserId(userId)),
  });

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <View style={styles.headerCopy}>
          <Eyebrow>나의 술자리 아카이브</Eyebrow>
          <DisplayText>함께한 밤을{'\n'}잊지 않도록</DisplayText>
        </View>
        <PrimaryButton
          label="기록"
          icon={Plus}
          onPress={() => router.push('/sessions/new')}
          style={styles.createButton}
        />
      </View>

      <View style={styles.summaryBand}>
        <View>
          <MetaText>남긴 술자리</MetaText>
          <SectionTitle>{sessionsQuery.data?.length ?? 0}개의 기억</SectionTitle>
        </View>
        <Pressable onPress={() => router.push('/friends')} style={styles.friendLink}>
          <BodyText style={styles.friendLinkText}>친구 보기</BodyText>
          <ArrowRight size={17} color={colors.accent} />
        </Pressable>
      </View>

      <View style={styles.listHeader}>
        <SectionTitle>최근 기록</SectionTitle>
        <MetaText>최신순</MetaText>
      </View>

      {sessionsQuery.isLoading ? <BodyText>기록을 불러오고 있어요.</BodyText> : null}
      {sessionsQuery.isError ? (
        <View style={styles.notice}>
          <BodyText>서버에 연결할 수 없어요.</BodyText>
          <PrimaryButton label="다시 시도" variant="secondary" onPress={() => sessionsQuery.refetch()} />
        </View>
      ) : null}
      {sessionsQuery.data?.length === 0 ? (
        <View style={styles.empty}>
          <MetaText>첫 잔보다 첫 기록이 더 오래 남아요.</MetaText>
          <SectionTitle>아직 남긴 술자리가 없어요.</SectionTitle>
          <PrimaryButton label="첫 술자리 기록하기" onPress={() => router.push('/sessions/new')} />
        </View>
      ) : null}

      <View style={styles.list}>
        {sessionsQuery.data?.map((session) => (
          <SessionCard
            key={session.id}
            session={session}
            onPress={() => router.push(`/sessions/${session.id}`)}
          />
        ))}
      </View>
    </View>
  );
}

function requireUserId(userId: number | null): number {
  if (!userId) throw new Error('사용자 연결이 필요합니다.');
  return userId;
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
  },
  header: {
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  headerCopy: {
    width: '100%',
    gap: spacing.sm,
  },
  createButton: {
    minWidth: 104,
  },
  summaryBand: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
    marginHorizontal: -spacing.lg,
    backgroundColor: colors.soft,
  },
  friendLink: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  friendLinkText: {
    color: colors.accent,
    fontFamily: 'NotoSansKRBold',
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  list: {
    gap: spacing.md,
    paddingBottom: 80,
  },
  empty: {
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    gap: spacing.md,
  },
  notice: {
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    gap: spacing.md,
  },
});
