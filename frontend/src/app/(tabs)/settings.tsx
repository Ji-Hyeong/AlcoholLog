import { ExternalLink, Server } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { PrimaryButton } from '@/components/buttons';
import { Screen } from '@/components/screen';
import { BodyText, DisplayText, Eyebrow, MetaText, SectionTitle } from '@/components/typography';
import { useConnection } from '@/providers/app-providers';
import { colors, radius, spacing } from '@/theme/tokens';

export default function SettingsScreen() {
  const router = useRouter();
  const { baseUrl, userId } = useConnection();

  return (
    <Screen>
      <View style={styles.header}>
        <Eyebrow>앱과 서버</Eyebrow>
        <DisplayText>설정</DisplayText>
      </View>
      <View style={styles.panel}>
        <Server size={24} color={colors.accent} />
        <View style={styles.panelCopy}>
          <SectionTitle>백엔드 연결</SectionTitle>
          <MetaText>{baseUrl}</MetaText>
          <BodyText>사용자 ID {userId ?? '미설정'}</BodyText>
        </View>
      </View>
      <PrimaryButton
        label="연결 설정 변경"
        icon={ExternalLink}
        variant="secondary"
        onPress={() => router.push('/setup')}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    gap: spacing.xs,
    paddingTop: spacing.md,
    paddingBottom: spacing.xl,
  },
  panel: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
  },
  panelCopy: {
    flex: 1,
    gap: spacing.sm,
  },
});
