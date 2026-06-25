import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { z } from 'zod';

import { PrimaryButton } from '@/components/buttons';
import { Chip, ChipRow } from '@/components/chip';
import { FormField } from '@/components/form-field';
import { Screen } from '@/components/screen';
import { BodyText, SectionTitle } from '@/components/typography';
import { ApiClientError, api } from '@/lib/api-client';
import { useConnection } from '@/providers/app-providers';
import { colors, spacing } from '@/theme/tokens';
import type { RelationshipType } from '@/types/api';

const relationships: { value: RelationshipType; label: string }[] = [
  { value: 'FRIEND', label: '친구' },
  { value: 'FAMILY', label: '가족' },
  { value: 'COWORKER', label: '직장' },
  { value: 'PARTNER', label: '연인' },
  { value: 'ACQUAINTANCE', label: '지인' },
  { value: 'OTHER', label: '기타' },
];

const schema = z.object({
  name: z.string().trim().min(1, '이름을 입력해주세요.').max(50),
  relationship: z.enum(['FRIEND', 'FAMILY', 'COWORKER', 'PARTNER', 'ACQUAINTANCE', 'OTHER']),
});

type FormValues = z.infer<typeof schema>;

export default function CreateFriendScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { baseUrl, userId } = useConnection();
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    setError,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', relationship: 'FRIEND' },
  });
  const selectedRelationship = watch('relationship');
  const mutation = useMutation({
    mutationFn: (values: FormValues) =>
      api.createFriend(baseUrl, requireUserId(userId), values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['friends'] });
      router.back();
    },
    onError: (error) => {
      setError('root', {
        message: error instanceof ApiClientError ? error.message : '친구를 추가하지 못했습니다.',
      });
    },
  });

  return (
    <Screen>
      <View style={styles.section}>
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <FormField
              label="이름"
              autoFocus
              placeholder="친구 이름"
              value={field.value}
              onChangeText={field.onChange}
              error={errors.name?.message}
            />
          )}
        />
      </View>
      <View style={styles.section}>
        <SectionTitle>관계</SectionTitle>
        <ChipRow>
          {relationships.map((relationship) => (
            <Chip
              key={relationship.value}
              label={relationship.label}
              selected={selectedRelationship === relationship.value}
              onPress={() => setValue('relationship', relationship.value)}
            />
          ))}
        </ChipRow>
      </View>
      {errors.root?.message ? <BodyText style={styles.error}>{errors.root.message}</BodyText> : null}
      <PrimaryButton
        label="친구 추가"
        loading={mutation.isPending}
        onPress={handleSubmit((values) => mutation.mutate(values))}
      />
    </Screen>
  );
}

function requireUserId(userId: number | null): number {
  if (!userId) throw new Error('사용자 연결이 필요합니다.');
  return userId;
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.md,
    paddingBottom: spacing.xl,
  },
  error: {
    color: colors.danger,
    paddingBottom: spacing.md,
  },
});
