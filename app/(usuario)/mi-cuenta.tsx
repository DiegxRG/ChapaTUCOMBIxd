import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { useLukitas } from '../../context/LukitasContext';
import { ticketsMock } from '../../data/mock/historial';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function MiCuentaScreen() {
    const router = useRouter();
    const { user, logout } = useAuth();
    const { saldo } = useLukitas();

    const menuItems = [
        { icon: 'cash-multiple', label: 'Lukitas', value: `${saldo.toFixed(2)} L`, color: Colors.primary, onPress: () => router.push('/(usuario)/lukitas') },
        { icon: 'ticket-outline', label: 'Mis tickets', value: `${ticketsMock.length} viajes`, color: '#8B5CF6', onPress: () => router.push('/(usuario)/ticket') },
        { icon: 'map-marker-plus-outline', label: 'Rutas contribuidas', value: '3 rutas', color: Colors.success, onPress: () => router.push('/(usuario)/contribuir-ruta') },
        { icon: 'bell-outline', label: 'Notificaciones', value: '2 nuevas', color: Colors.warning, onPress: () => Alert.alert('🔔 Notificaciones', 'No tienes notificaciones nuevas.\n\nEsta función estará disponible en la versión completa.') },
        { icon: 'cog-outline', label: 'Configuración', value: '', color: Colors.dark.textSecondary, onPress: () => Alert.alert('⚙️ Configuración', 'Próximamente podrás configurar:\n\n• Idioma\n• Notificaciones push\n• Privacidad\n• Datos de la cuenta') },
    ];

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Profile header */}
                <View style={styles.profileCard}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{user?.nombre?.[0] || 'U'}</Text>
                    </View>
                    <Text style={styles.name}>{user?.nombre || 'Usuario Demo'}</Text>
                    <Text style={styles.email}>{user?.email || 'demo@chapatucombi.pe'}</Text>
                    <View style={styles.roleBadge}>
                        <MaterialCommunityIcons name="account-outline" size={14} color={Colors.primary} />
                        <Text style={styles.roleText}>Pasajero</Text>
                    </View>
                </View>

                {/* Lukitas banner */}
                <TouchableOpacity style={styles.lukitasBanner} onPress={() => router.push('/(usuario)/lukitas')}>
                    <View style={styles.lukitasLeft}>
                        <MaterialCommunityIcons name="cash-multiple" size={28} color={Colors.primary} />
                        <View>
                            <Text style={styles.lukitasLabel}>Tu saldo</Text>
                            <Text style={styles.lukitasAmount}>{saldo.toFixed(2)} Lukitas</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.lukitasBtn} onPress={() => router.push('/(usuario)/lukitas')}>
                        <Text style={styles.lukitasBtnText}>Recargar</Text>
                    </TouchableOpacity>
                </TouchableOpacity>

                {/* Menu */}
                {menuItems.map((item, i) => (
                    <TouchableOpacity key={i} style={styles.menuItem} onPress={item.onPress} activeOpacity={0.7}>
                        <View style={[styles.menuIcon, { backgroundColor: item.color + '20' }]}>
                            <MaterialCommunityIcons name={item.icon as any} size={20} color={item.color} />
                        </View>
                        <Text style={styles.menuLabel}>{item.label}</Text>
                        {item.value ? <Text style={styles.menuValue}>{item.value}</Text> : null}
                        <MaterialCommunityIcons name="chevron-right" size={20} color={Colors.dark.textSecondary} />
                    </TouchableOpacity>
                ))}

                {/* Logout */}
                <TouchableOpacity style={styles.logoutBtn} onPress={async () => { await logout(); router.replace('/(auth)/select-role'); }} activeOpacity={0.8}>
                    <MaterialCommunityIcons name="logout" size={20} color={Colors.error} />
                    <Text style={styles.logoutText}>Cerrar sesión</Text>
                </TouchableOpacity>

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background },
    scrollContent: { paddingTop: 60, paddingHorizontal: 20 },
    profileCard: {
        backgroundColor: Colors.dark.surface, borderRadius: 20, padding: 24,
        alignItems: 'center', marginBottom: 16,
    },
    avatar: {
        width: 72, height: 72, borderRadius: 36, backgroundColor: Colors.primary + '30',
        justifyContent: 'center', alignItems: 'center', marginBottom: 12,
        borderWidth: 2, borderColor: Colors.primary,
    },
    avatarText: { fontSize: 28, fontWeight: '700', color: Colors.primary },
    name: { ...Typography.heading2, color: Colors.dark.text },
    email: { ...Typography.bodySmall, color: Colors.dark.textSecondary, marginBottom: 8 },
    roleBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        backgroundColor: Colors.primary + '15', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12,
    },
    roleText: { ...Typography.caption, color: Colors.primary },
    lukitasBanner: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        backgroundColor: Colors.dark.surface, borderRadius: 16, padding: 16, marginBottom: 20,
        borderWidth: 1, borderColor: Colors.primary + '30',
    },
    lukitasLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    lukitasLabel: { ...Typography.caption, color: Colors.dark.textSecondary },
    lukitasAmount: { ...Typography.heading3, color: Colors.primary },
    lukitasBtn: { backgroundColor: Colors.primary, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 10 },
    lukitasBtnText: { ...Typography.caption, color: '#FFF', fontWeight: '600' },
    menuItem: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: Colors.dark.surface, borderRadius: 14, padding: 16, marginBottom: 8,
    },
    menuIcon: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    menuLabel: { ...Typography.body, color: Colors.dark.text, flex: 1 },
    menuValue: { ...Typography.bodySmall, color: Colors.dark.textSecondary },
    logoutBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
        paddingVertical: 16, borderRadius: 14, marginTop: 20,
        borderWidth: 1, borderColor: Colors.error + '30',
    },
    logoutText: { ...Typography.body, color: Colors.error, fontWeight: '600' },
});
