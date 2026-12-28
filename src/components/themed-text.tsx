import { StyleSheet, Text, type TextProps } from 'react-native';

import { useTheme, type AppTheme } from '@/hooks/use-theme';
import { fonts } from '@/theme/fonts';
import { fontSize, lineHeight } from '@/theme/layout';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'bold' | 'small' | 'smallBold' | 'title' | 'heading';
  themeColor?: keyof AppTheme['colors'];
  /** Rang du titre (1 = écran, 2 = section) : un lecteur d'écran permet de sauter de titre en titre. */
  headingLevel?: 1 | 2;
};

export function ThemedText({ style, type = 'default', themeColor, headingLevel, ...rest }: ThemedTextProps) {
  const theme = useTheme();

  const headingProps = headingLevel ? { role: 'heading' as const, 'aria-level': headingLevel } : null;

  return (
    <Text
      style={[{ color: theme.colors[themeColor ?? 'text'] }, styles[type], style]}
      {...headingProps}
      {...rest}
    />
  );
}

const body = { fontSize: fontSize.base, lineHeight: fontSize.base * lineHeight };
const small = { fontSize: fontSize.sm, lineHeight: fontSize.sm * lineHeight };

const styles = StyleSheet.create({
  default: { ...body, fontFamily: fonts.regular },
  bold: { ...body, fontFamily: fonts.heading },
  small: { ...small, fontFamily: fonts.regular },
  smallBold: { ...small, fontFamily: fonts.heading },
  title: {
    fontFamily: fonts.display,
    fontSize: fontSize['3xl'],
    lineHeight: fontSize['3xl'] * 1.25,
    letterSpacing: fontSize['3xl'] * -0.03,
  },
  heading: {
    fontFamily: fonts.heading,
    fontSize: fontSize.xl,
    lineHeight: fontSize.xl * 1.3,
  },
});
