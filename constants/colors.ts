// Paleta de colores — Chapa Tu Combi
// Regla de oro: naranja solo en elementos interactivos. Fondos oscuros o crema cálido. Nunca blanco puro ni negro puro.

const Colors = {
  // Naranja
  primary: '#F97316',
  primaryDark: '#C2580C',
  primaryLight: '#FED7AA',
  primaryGlow: 'rgba(249, 115, 22, 0.15)',

  // Modo Oscuro
  dark: {
    background: '#0F0F0F',
    surface: '#1A1A1A',
    surfaceMedium: '#252525',
    text: '#F5F0EB',
    textSecondary: '#A89B8C',
    border: '#333333',
  },

  // Modo Claro
  light: {
    background: '#FAF6F1',
    surface: '#F0EBE3',
    surfaceMedium: '#E5DDD4',
    text: '#1A1008',
    textSecondary: '#6B5B4E',
    border: '#D4CCC3',
  },

  // Estados
  success: '#22C55E',
  error: '#EF4444',
  warning: '#EAB308',
  info: '#3B82F6',

  // Utilidades
  transparent: 'transparent',
  overlay: 'rgba(0, 0, 0, 0.5)',
};

export default Colors;
