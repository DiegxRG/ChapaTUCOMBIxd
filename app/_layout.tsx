import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider } from '../context/ThemeContext';
import { LukitasProvider } from '../context/LukitasContext';

export default function RootLayout() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <LukitasProvider>
                    <StatusBar style="light" />
                    <Stack screenOptions={{ headerShown: false }}>
                        <Stack.Screen name="index" />
                        <Stack.Screen name="(auth)" />
                        <Stack.Screen name="(chofer)" />
                        <Stack.Screen name="(cobrador)" />
                        <Stack.Screen name="(usuario)" />
                    </Stack>
                </LukitasProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}
