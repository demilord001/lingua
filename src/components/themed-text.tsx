import { StyleSheet, Text, type TextProps } from 'react-native';

import { colors, fontFamily, typography, type TypographyToken, type ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'small' | 'smallBold' | 'subtitle' | 'link' | 'linkPrimary' | 'code';
  themeColor?: ThemeColor;
};

const typeMap: Record<NonNullable<ThemedTextProps['type']>, TypographyToken> = {
  default: 'bodyLarge', title: 'h1', small: 'bodyMedium', smallBold: 'h4', subtitle: 'h2', link: 'bodyMedium', linkPrimary: 'bodyMedium', code: 'caption',
};

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const textColor = theme[themeColor ?? 'text'];
  return <Text style={[typography[typeMap[type]], { color: textColor }, type === 'linkPrimary' && styles.linkPrimary, type === 'code' && styles.code, style]} {...rest} />;
}

const styles = StyleSheet.create({
  linkPrimary: { color: colors.brand.blue },
  code: { fontFamily: fontFamily.regular },
});
