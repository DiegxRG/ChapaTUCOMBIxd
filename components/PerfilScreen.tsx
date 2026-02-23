import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Colors from '../constants/colors';
import Typography from '../constants/typography';

export default function PerfilScreen() {
    const router = useRouter();
    const { user, logout } = useAuth();
    const { mode, colors, toggleTheme } = useTheme();

    const roleName = user?.rol === 'chofer' ? 'Chofer 🚗' : user?.rol === 'cobrador' ? 'Cobrador 🎫' : 'Pasajero 👤';

    const handleLogout = async () => {
        await logout();
        router.replace('/(auth)/select-role');
    };

    const handleNotificaciones = () => {
        Alert.alert('Notificaciones', '🔔 No tienes notificaciones nuevas.\n\nEsta función estará disponible en la versión completa.', [{ text: 'OK' }]);
    };

    const handleConfiguracion = () => {
        Alert.alert('Configuración', '⚙️ Próximamente podrás configurar:\n\n• Idioma\n• Notificaciones push\n• Privacidad\n• Datos de la cuenta', [{ text: 'OK' }]);
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={[styles.title, { color: colors.text }]}>Perfil</Text>

                {/* Avatar */}
                <View style={[styles.profileCard, { backgroundColor: colors.surface }]}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{user?.nombre?.[0] || 'U'}</Text>
                    </View>
                    <Text style={[styles.name, { color: colors.text }]}>{user?.nombre || 'Usuario Demo'}</Text>
                    <Text style={styles.email}>{user?.email || 'demo@chapatucombi.pe'}</Text>
                    <View style={styles.roleBadge}>
                        <Text style={styles.roleText}>{roleName}</Text>
                    </View>
                </View>

                {/* Info */}
                <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
                    <InfoRow icon="cellphone" label="Celular" value={user?.celular || '999999999'} textColor={colors.text} />
                    {user?.dni && <InfoRow icon="card-account-details-outline" label="DNI" value={user.dni} textColor={colors.text} />}
                    {user?.placa && <InfoRow icon="car" label="Placa" value={user.placa} textColor={colors.text} />}
                    {user?.empresa && <InfoRow icon="domain" label="Empresa" value={user.empresa} textColor={colors.text} />}
                    {user?.numeroRuta && <InfoRow icon="map-marker-path" label="Ruta" value={`#${user.numeroRuta}`} textColor={colors.text} />}
                </View>

                {/* Modo oscuro */}
                <View style={[styles.settingRow, { backgroundColor: colors.surface }]}>
                    <MaterialCommunityIcons name={mode === 'dark' ? 'weather-night' : 'weather-sunny'} size={22} color={Colors.primary} />
                    <Text style={[styles.settingLabel, { color: colors.text }]}>Modo {mode === 'dark' ? 'oscuro' : 'claro'}</Text>
                    <Switch
                        value={mode === 'dark'}
                        onValueChange={toggleTheme}
                        trackColor={{ false: '#ccc', true: Colors.primary + '60' }}
                        thumbColor={mode === 'dark' ? Colors.primary : '#FFF'}
                    />
                </View>

                {/* Notificaciones */}
                <TouchableOpacity style={[styles.settingRow, { backgroundColor: colors.surface }]} onPress={handleNotificaciones}>
                    <MaterialCommunityIcons name="bell-outline" size={22} color={Colors.warning} />
                    <Text style={[styles.settingLabel, { color: colors.text }]}>Notificaciones</Text>
                    <View style={styles.badge}><Text style={styles.badgeText}>2</Text></View>
                </TouchableOpacity>

                {/* Configuración */}
                <TouchableOpacity style={[styles.settingRow, { backgroundColor: colors.surface }]} onPress={handleConfiguracion}>
                    <MaterialCommunityIcons name="cog-outline" size={22} color={Colors.dark.textSecondary} />
                    <Text style={[styles.settingLabel, { color: colors.text }]}>Configuración</Text>
                    <MaterialCommunityIcons name="chevron-right" size={20} color={Colors.dark.textSecondary} />
                </TouchableOpacity>

                {/* Logout */}
                <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.8}>
                    <MaterialCommunityIcons name="logout" size={20} color={Colors.error} />
                    <Text style={styles.logoutText}>Cerrar sesión</Text>
                </TouchableOpacity>

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

function InfoRow({ icon, label, value, textColor }: { icon: string; label: string; value: string; textColor: string }) {
    return (
        <View style={infoStyles.row}>
            <MaterialCommunityIcons name={icon as any} size={18} color={Colors.dark.textSecondary} />
            <Text style={infoStyles.label}>{label}</Text>
            <Text style={[infoStyles.value, { color: textColor }]}>{value}</Text>
        </View>
    );
}

const infoStyles = StyleSheet.create({
    row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
    label: { ...Typography.bodySmall, color: Colors.dark.textSecondary, width: 80 },
    value: { ...Typography.body, flex: 1 },
});

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { paddingTop: 60, paddingHorizontal: 20 },
    title: { ...Typography.heading1, marginBottom: 20 },
    profileCard: {
        borderRadius: 20, padding: 24, alignItems: 'center', marginBottom: 16,
    },
    avatar: {
        width: 80, height: 80, borderRadius: 40, backgroundColor: Colors.primary + '25',
        justifyContent: 'center', alignItems: 'center', marginBottom: 12,
        borderWidth: 2, borderColor: Colors.primary,
    },
    avatarText: { fontSize: 32, fontWeight: '700', color: Colors.primary },
    name: { ...Typography.heading2 },
    email: { ...Typography.bodySmall, color: Colors.dark.textSecondary, marginBottom: 8 },
    roleBadge: {
        backgroundColor: Colors.primary + '15', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 12,
    },
    roleText: { ...Typography.caption, color: Colors.primary, fontWeight: '600' },
    infoCard: { borderRadius: 16, padding: 16, marginBottom: 16 },
    settingRow: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        borderRadius: 14, padding: 16, marginBottom: 8,
    },
    settingLabel: { ...Typography.body, flex: 1 },
    badge: {
        backgroundColor: Colors.error, width: 22, height: 22, borderRadius: 11,
        justifyContent: 'center', alignItems: 'center',
    },
    badgeText: { color: '#FFF', fontSize: 11, fontWeight: '700' },
    logoutBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
        paddingVertical: 16, borderRadius: 14, borderWidth: 1, borderColor: Colors.error + '30',
        marginTop: 12,
    },
    logoutText: { ...Typography.body, color: Colors.error, fontWeight: '600' },
});
