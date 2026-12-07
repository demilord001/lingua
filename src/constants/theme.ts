import { Platform } from 'react-native';
import { colors, fontFamily, spacing, typography } from '@/theme';

export const Colors = {
  light: { text: colors.neutral.textPrimary, background: colors.neutral.background, backgroundElement: colors.neutral.surface, backgroundSelected: colors.brand.purple, textSecondary: colors.neutral.textSecondary },
  dark: { text: colors.white, background: colors.neutral.textPrimary, backgroundElement: '#171D38', backgroundSelected: colors.brand.purple, textSecondary: '#AAB0C5' },
} as const;
export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;
export const Fonts = Platform.select({
  ios: { sans: fontFamily.regular, serif: 'ui-serif', rounded: fontFamily.semiBold, mono: 'ui-monospace' },
  default: { sans: fontFamily.regular, serif: 'serif', rounded: fontFamily.semiBold, mono: 'monospace' },
  web: { sans: 'Poppins-Regular', serif: 'serif', rounded: 'Poppins-SemiBold', mono: 'monospace' },
});
export const Spacing = { half: spacing.xs / 2, one: spacing.xs, two: spacing.sm, three: spacing.md, four: spacing.lg, five: spacing.xl, six: spacing.xxxl } as const;
export { colors, fontFamily, spacing, typography };
export type { TypographyToken } from '@/theme/typography';
export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
