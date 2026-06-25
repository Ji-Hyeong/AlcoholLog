import { PlugZap } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { PrimaryButton } from '@/components/buttons';
import { BodyText, DisplayText } from '@/components/typography';
import { useConnection } from '@/providers/app-providers';
import { colors, spacing } from '@/theme/tokens';

export function ConnectionRequired({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { ready, userId } = useConnection();

  if (!ready) {
    return null;
  }

  if (!userId) {
    return (
      <View style={styles.container}>
        <PlugZap size={34} color={colors.primary} />
        <DisplayText>음주록을 연결해요</DisplayText>
        <BodyText style={styles.copy}>
          개발용 계정을 만든 뒤 친구와 술자리 기록을 바로 시작할 수 있어요.
        </BodyText>
        <PrimaryButton label="연결 설정" onPress={() => router.push('/setup')} />
      </View>
    );
  }

  return children;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  copy: {
    color: colors.muted,
    maxWidth: 360,
  },
});
