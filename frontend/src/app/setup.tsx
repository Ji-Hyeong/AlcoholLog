import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';
import { z } from 'zod';

import { PrimaryButton } from '@/components/buttons';
import { FieldGroup, FormField } from '@/components/form-field';
import { Screen } from '@/components/screen';
import { BodyText, SectionTitle } from '@/components/typography';
import { ApiClientError, api } from '@/lib/api-client';
import { useConnection } from '@/providers/app-providers';
import { colors, radius, spacing } from '@/theme/tokens';

const schema = z.object({
  baseUrl: z.string().url('올바른 서버 주소를 입력해주세요.'),
  email: z.string().email('올바른 이메일을 입력해주세요.'),
  nickname: z.string().trim().min(1, '닉네임을 입력해주세요.').max(50),
});

type FormValues = z.infer<typeof schema>;

export default function SetupScreen() {
  const router = useRouter();
  const { baseUrl, saveConnection } = useConnection();
  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      baseUrl,
      email: 'ji@example.com',
      nickname: '지형',
    },
  });
  const createUser = useMutation({
    mutationFn: (values: FormValues) =>
      api.createUser(values.baseUrl, { email: values.email, nickname: values.nickname }),
    onSuccess: async (user, values) => {
      await saveConnection(values.baseUrl, user.id);
      router.replace('/');
    },
    onError: (error) => {
      setError('root', {
        message: error instanceof ApiClientError ? error.message : '연결에 실패했습니다.',
      });
    },
  });

  return (
    <Screen>
      <View style={styles.intro}>
        <SectionTitle>개발 연결 설정</SectionTitle>
        <BodyText style={styles.copy}>
          현재는 로그인 대신 개발용 사용자를 생성해 API 연결을 확인합니다.
        </BodyText>
      </View>
      <FieldGroup>
        <Controller
          control={control}
          name="baseUrl"
          render={({ field }) => (
            <FormField
              label="백엔드 주소"
              autoCapitalize="none"
              autoCorrect={false}
              value={field.value}
              onChangeText={field.onChange}
              error={errors.baseUrl?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <FormField
              label="이메일"
              keyboardType="email-address"
              autoCapitalize="none"
              value={field.value}
              onChangeText={field.onChange}
              error={errors.email?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="nickname"
          render={({ field }) => (
            <FormField
              label="닉네임"
              value={field.value}
              onChangeText={field.onChange}
              error={errors.nickname?.message}
            />
          )}
        />
      </FieldGroup>
      {errors.root?.message ? (
        <View style={styles.error}>
          <BodyText style={styles.errorText}>{errors.root.message}</BodyText>
        </View>
      ) : null}
      <PrimaryButton
        label="사용자 만들고 연결"
        loading={createUser.isPending}
        onPress={handleSubmit((values) => createUser.mutate(values))}
        style={styles.submit}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: {
    gap: spacing.sm,
    paddingBottom: spacing.xl,
  },
  copy: {
    color: colors.muted,
  },
  error: {
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: '#FCE8E6',
  },
  errorText: {
    color: colors.danger,
  },
  submit: {
    marginTop: spacing.xl,
  },
});
