import figlet from 'figlet';
import gradient from 'gradient-string';

export const LOGO_TEXT = 'DiffMind';

export function getLogo() {
  const ascii = figlet.textSync(LOGO_TEXT, { font: 'Slant' });
  return gradient.pastel.multiline(ascii);
}

export const APP_VERSION = '3.0.0-premium';

export const THEME = {
  primary: '#50fa7b',
  secondary: '#8be9fd',
  error: '#ff5555',
  warning: '#f1fa8c',
  info: '#bd93f9',
  background: '#282a36',
  foreground: '#f8f8f2',
};
