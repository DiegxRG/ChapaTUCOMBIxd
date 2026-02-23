import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Colors from '../../constants/colors';

export default function UsuarioLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: Colors.dark.surface,
                    borderTopColor: Colors.dark.surfaceMedium,
                    borderTopWidth: 1,
                    height: 65,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
                tabBarActiveTintColor: Colors.primary,
                tabBarInactiveTintColor: Colors.dark.textSecondary,
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '600',
                },
            }}
        >
            <Tabs.Screen
                name="buscar-ruta"
                options={{
                    title: 'Buscar Ruta',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="magnify" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="empresas"
                options={{
                    title: 'Empresas',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="domain" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="noticias"
                options={{
                    title: 'Noticias',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="newspaper-variant-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="mi-cuenta"
                options={{
                    title: 'Mi Cuenta',
                    tabBarIcon: ({ color, size }) => (
                        <MaterialCommunityIcons name="account-circle-outline" size={size} color={color} />
                    ),
                }}
            />
            <Tabs.Screen name="detalle-ruta" options={{ href: null }} />
            <Tabs.Screen name="empresa-detalle" options={{ href: null }} />
            <Tabs.Screen name="lukitas" options={{ href: null }} />
            <Tabs.Screen name="contribuir-ruta" options={{ href: null }} />
            <Tabs.Screen name="ticket" options={{ href: null }} />
        </Tabs>
    );
}
