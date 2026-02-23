import React, { createContext, useContext, useState, ReactNode } from 'react';
import Colors from '../constants/colors';

type ThemeMode = 'dark' | 'light';

interface ThemeColors {
    background: string;
    surface: string;
    surfaceMedium: string;
    text: string;
    textSecondary: string;
    border: string;
    primary: string;
    primaryDark: string;
    primaryLight: string;
    primaryGlow: string;
    success: string;
    error: string;
    warning: string;
    info: string;
    overlay: string;
}

interface ThemeContextType {
    mode: ThemeMode;
    colors: ThemeColors;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function getThemeColors(mode: ThemeMode): ThemeColors {
    const modeColors = mode === 'dark' ? Colors.dark : Colors.light;
    return {
        ...modeColors,
        primary: Colors.primary,
        primaryDark: Colors.primaryDark,
        primaryLight: Colors.primaryLight,
        primaryGlow: Colors.primaryGlow,
        success: Colors.success,
        error: Colors.error,
        warning: Colors.warning,
        info: Colors.info,
        overlay: Colors.overlay,
    };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [mode, setMode] = useState<ThemeMode>('dark');

    const toggleTheme = () => {
        setMode(prev => (prev === 'dark' ? 'light' : 'dark'));
    };

    const colors = getThemeColors(mode);

    return (
        <ThemeContext.Provider value={{ mode, colors, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
