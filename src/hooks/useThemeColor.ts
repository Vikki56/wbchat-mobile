import { useColorScheme } from './useColorScheme';

const colors = {
  light: {
    background: '#fff',
    text: '#000',
  },
  dark: {
    background: '#000',
    text: '#fff',
  },
};

export function useThemeColor(
  props: { light?: string; dark?: string },
  colorName: keyof typeof colors.light
) {
  const theme = useColorScheme() ?? 'light';
  return props[theme] ?? colors[theme][colorName];
}