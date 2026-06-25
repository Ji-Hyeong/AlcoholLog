import { useQuery } from '@tanstack/react-query';
import { Plus, Search, Users } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { PrimaryButton } from '@/components/buttons';
import { ConnectionRequired } from '@/components/connection-state';
import { Screen } from '@/components/screen';
import { BodyText, DisplayText, Eyebrow, MetaText, SectionTitle } from '@/components/typography';
import { api } from '@/lib/api-client';
import { useConnection } from '@/providers/app-providers';
import { colors, fonts, radius, spacing } from '@/theme/tokens';
import type { RelationshipType } from '@/types/api';

const relationshipLabels: Record<RelationshipType, string> = {
  FRIEND: '친구',
  FAMILY: '가족',
  COWORKER: '직장',
  PARTNER: '연인',
  ACQUAINTANCE: '지인',
  OTHER: '기타',
};

export default function FriendsScreen() {
  return (
    <Screen>
      <ConnectionRequired>
        <FriendsContent />
      </ConnectionRequired>
    </Screen>
  );
}

function FriendsContent() {
  const router = useRouter();
  const { baseUrl, userId } = useConnection();
  const [keyword, setKeyword] = useState('');
  const friendsQuery = useQuery({
    queryKey: ['friends', baseUrl, userId],
    queryFn: () => api.getFriends(baseUrl, requireUserId(userId)),
  });
  const filtered = useMemo(
    () =>
      friendsQuery.data?.filter((friend) =>
        friend.name.toLowerCase().includes(keyword.trim().toLowerCase()),
      ) ?? [],
    [friendsQuery.data, keyword],
  );

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <View style={styles.copy}>
          <Eyebrow>함께한 사람들</Eyebrow>
          <DisplayText>친구</DisplayText>
        </View>
        <PrimaryButton
          label="추가"
          icon={Plus}
          onPress={() => router.push('/friends/new')}
          style={styles.addButton}
        />
      </View>

      <View style={styles.search}>
        <Search size={19} color={colors.muted} />
        <TextInput
          value={keyword}
          onChangeText={setKeyword}
          placeholder="친구 이름 검색"
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
        />
      </View>

      <View style={styles.listHeader}>
        <SectionTitle>전체 친구</SectionTitle>
        <MetaText>{filtered.length}명</MetaText>
      </View>

      {friendsQuery.isError ? (
        <PrimaryButton label="친구 목록 다시 불러오기" variant="secondary" onPress={() => friendsQuery.refetch()} />
      ) : null}

      {friendsQuery.isSuccess && filtered.length === 0 ? (
        <View style={styles.empty}>
          <Users size={28} color={colors.accent} />
          <SectionTitle>자주 만나는 친구를 추가해보세요.</SectionTitle>
          <BodyText style={styles.muted}>기록할 때 두 번의 탭 안에 바로 선택할 수 있어요.</BodyText>
        </View>
      ) : null}

      <View style={styles.list}>
        {filtered.map((friend) => (
          <Pressable key={friend.id} style={({ pressed }) => [styles.friend, pressed && styles.pressed]}>
            <View style={styles.avatar}>
              <BodyText style={styles.avatarText}>{friend.name.slice(0, 1)}</BodyText>
            </View>
            <View style={styles.friendCopy}>
              <SectionTitle>{friend.name}</SectionTitle>
              <MetaText>
                {relationshipLabels[friend.relationship]} · 함께한 기록 {friend.includedCount}회
              </MetaText>
            </View>
          </Pressable>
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
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  copy: {
    gap: spacing.xs,
  },
  addButton: {
    minWidth: 88,
  },
  search: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  searchInput: {
    flex: 1,
    color: colors.ink,
    fontFamily: fonts.body,
    fontSize: 15,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  list: {
    gap: spacing.sm,
  },
  friend: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.soft,
  },
  avatarText: {
    color: colors.primaryDark,
    fontFamily: fonts.bold,
  },
  friendCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  empty: {
    paddingVertical: spacing.xxl,
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  muted: {
    color: colors.muted,
  },
  pressed: {
    opacity: 0.7,
  },
});
