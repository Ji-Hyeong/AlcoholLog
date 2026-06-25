import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, UserPlus } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { z } from 'zod';

import { PrimaryButton } from '@/components/buttons';
import { Chip, ChipRow } from '@/components/chip';
import { FieldGroup, FormField } from '@/components/form-field';
import { Screen } from '@/components/screen';
import { BodyText, MetaText, SectionTitle } from '@/components/typography';
import { ApiClientError, api } from '@/lib/api-client';
import { useConnection } from '@/providers/app-providers';
import { colors, fonts, radius, spacing } from '@/theme/tokens';
import type { TimeSlot } from '@/types/api';

const timeSlots: { value: TimeSlot; label: string }[] = [
  { value: 'AFTERNOON', label: '오후' },
  { value: 'EVENING', label: '저녁' },
  { value: 'NIGHT', label: '밤' },
  { value: 'DAWN', label: '새벽' },
];

const schema = z.object({
  title: z.string().trim().min(1, '제목을 입력해주세요.').max(60),
  purpose: z.string().trim().min(1, '모임 이유를 입력해주세요.').max(120),
  sessionDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, '날짜 형식은 YYYY-MM-DD입니다.'),
  timeSlot: z.enum(['AFTERNOON', 'EVENING', 'NIGHT', 'DAWN']),
  placeName: z.string().max(100),
  mainDrink: z.string().max(50),
  hashtags: z.string(),
  moodTags: z.string(),
  memo: z.string().max(2000),
  nextConversation: z.string().max(2000),
});

type FormValues = z.infer<typeof schema>;

export default function CreateSessionScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { baseUrl, userId } = useConnection();
  const [selectedFriendIds, setSelectedFriendIds] = useState<number[]>([]);
  const [friendKeyword, setFriendKeyword] = useState('');
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: '',
      purpose: '',
      sessionDate: formatLocalDate(new Date()),
      timeSlot: 'NIGHT',
      placeName: '',
      mainDrink: '',
      hashtags: '',
      moodTags: '',
      memo: '',
      nextConversation: '',
    },
  });
  const selectedTimeSlot = watch('timeSlot');
  const friendsQuery = useQuery({
    queryKey: ['friends', baseUrl, userId],
    queryFn: () => api.getFriends(baseUrl, requireUserId(userId)),
  });
  const createFriend = useMutation({
    mutationFn: () =>
      api.createFriend(baseUrl, requireUserId(userId), {
        name: friendKeyword.trim(),
        relationship: 'FRIEND',
      }),
    onSuccess: async (friend) => {
      setSelectedFriendIds((current) => [...current, friend.id]);
      setFriendKeyword('');
      await queryClient.invalidateQueries({ queryKey: ['friends'] });
    },
  });
  const createSession = useMutation({
    mutationFn: (values: FormValues) =>
      api.createSession(baseUrl, requireUserId(userId), {
        ...values,
        friendIds: selectedFriendIds,
        hashtags: splitTags(values.hashtags),
        moodTags: splitTags(values.moodTags),
      }),
    onSuccess: async (session) => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['sessions'] }),
        queryClient.invalidateQueries({ queryKey: ['friends'] }),
      ]);
      router.replace(`/sessions/${session.id}`);
    },
    onError: (error) => {
      setError('root', {
        message: error instanceof ApiClientError ? error.message : '기록을 저장하지 못했습니다.',
      });
    },
  });
  const filteredFriends =
    friendsQuery.data?.filter((friend) =>
      friend.name.toLowerCase().includes(friendKeyword.trim().toLowerCase()),
    ) ?? [];
  const hasExactFriend = friendsQuery.data?.some(
    (friend) => friend.name.toLowerCase() === friendKeyword.trim().toLowerCase(),
  );

  const submit = handleSubmit((values) => {
    if (selectedFriendIds.length === 0) {
      setError('root', { message: '함께한 친구를 한 명 이상 선택해주세요.' });
      return;
    }
    createSession.mutate(values);
  });

  return (
    <Screen>
      <FieldGroup>
        <Controller
          control={control}
          name="title"
          render={({ field }) => (
            <FormField
              label="기록 제목"
              placeholder="상준 생일 전야"
              value={field.value}
              onChangeText={field.onChange}
              error={errors.title?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="purpose"
          render={({ field }) => (
            <FormField
              label="무엇을 기념했나요?"
              placeholder="생일을 미리 축하한 날"
              value={field.value}
              onChangeText={field.onChange}
              error={errors.purpose?.message}
            />
          )}
        />
      </FieldGroup>

      <View style={styles.section}>
        <SectionTitle>언제 만났나요?</SectionTitle>
        <Controller
          control={control}
          name="sessionDate"
          render={({ field }) => (
            <FormField
              label="날짜"
              placeholder="2026-06-24"
              value={field.value}
              onChangeText={field.onChange}
              error={errors.sessionDate?.message}
            />
          )}
        />
        <ChipRow>
          {timeSlots.map((slot) => (
            <Chip
              key={slot.value}
              label={slot.label}
              selected={selectedTimeSlot === slot.value}
              onPress={() => setValue('timeSlot', slot.value)}
            />
          ))}
        </ChipRow>
      </View>

      <View style={styles.section}>
        <SectionTitle>누구와 함께했나요?</SectionTitle>
        <ChipRow>
          {friendsQuery.data
            ?.filter((friend) => selectedFriendIds.includes(friend.id))
            .map((friend) => (
              <Chip
                key={friend.id}
                label={friend.name}
                selected
                removable
                onPress={() =>
                  setSelectedFriendIds((current) => current.filter((id) => id !== friend.id))
                }
              />
            ))}
        </ChipRow>
        <View style={styles.friendSearch}>
          <TextInput
            value={friendKeyword}
            onChangeText={setFriendKeyword}
            placeholder="친구 이름 검색 또는 새로 추가"
            placeholderTextColor={colors.muted}
            style={styles.friendInput}
          />
        </View>
        <ChipRow>
          {(friendKeyword ? filteredFriends : friendsQuery.data?.slice(0, 8) ?? [])
            .filter((friend) => !selectedFriendIds.includes(friend.id))
            .map((friend) => (
              <Chip
                key={friend.id}
                label={friend.name}
                onPress={() => setSelectedFriendIds((current) => [...current, friend.id])}
              />
            ))}
        </ChipRow>
        {friendKeyword.trim() && !hasExactFriend ? (
          <PrimaryButton
            label={`'${friendKeyword.trim()}' 바로 추가`}
            icon={UserPlus}
            variant="secondary"
            loading={createFriend.isPending}
            onPress={() => createFriend.mutate()}
          />
        ) : null}
      </View>

      <View style={styles.section}>
        <FieldGroup>
          <Controller
            control={control}
            name="placeName"
            render={({ field }) => (
              <FormField
                label="장소"
                placeholder="합정 작은 포차"
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />
          <Controller
            control={control}
            name="mainDrink"
            render={({ field }) => (
              <FormField
                label="대표 술"
                placeholder="소주"
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />
          <Controller
            control={control}
            name="hashtags"
            render={({ field }) => (
              <FormField
                label="해시태그"
                placeholder="생일, 오랜만, 합정"
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />
          <Controller
            control={control}
            name="moodTags"
            render={({ field }) => (
              <FormField
                label="분위기"
                placeholder="편한, 시끄러운"
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />
          <Controller
            control={control}
            name="memo"
            render={({ field }) => (
              <FormField
                label="메모"
                multiline
                placeholder="기억하고 싶은 이야기를 적어보세요."
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />
          <Controller
            control={control}
            name="nextConversation"
            render={({ field }) => (
              <FormField
                label="다시 꺼낼 이야기"
                multiline
                placeholder="다음에 이어서 이야기할 내용을 남겨보세요."
                value={field.value}
                onChangeText={field.onChange}
              />
            )}
          />
        </FieldGroup>
      </View>

      {createFriend.isError ? (
        <MetaText style={styles.error}>친구를 추가하지 못했습니다.</MetaText>
      ) : null}
      {errors.root?.message ? <BodyText style={styles.error}>{errors.root.message}</BodyText> : null}
      <PrimaryButton
        label="기록 저장"
        icon={Plus}
        loading={createSession.isPending}
        onPress={submit}
      />
    </Screen>
  );
}

function requireUserId(userId: number | null): number {
  if (!userId) throw new Error('사용자 연결이 필요합니다.');
  return userId;
}

function splitTags(value: string): string[] {
  return value
    .split(',')
    .map((tag) => tag.trim().replace(/^#/, ''))
    .filter(Boolean);
}

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.md,
    paddingTop: spacing.xl,
  },
  friendSearch: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    justifyContent: 'center',
  },
  friendInput: {
    paddingHorizontal: spacing.md,
    color: colors.ink,
    fontFamily: fonts.body,
    fontSize: 15,
  },
  error: {
    color: colors.danger,
    paddingVertical: spacing.md,
  },
});
