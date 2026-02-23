import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth, UserRole } from '../../context/AuthContext';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

const roles: { key: UserRole; icon: string; label: string; desc: string }[] = [
    { key: 'chofer', icon: 'steering', label: 'Chofer', desc: 'Gestiona tu ruta y pasajeros' },
    { key: 'cobrador', icon: 'ticket-outline', label: 'Cobrador', desc: 'Cobra y emite tickets' },
    { key: 'usuario', icon: 'account-outline', label: 'Pasajero', desc: 'Encuentra tu combi' },
];

export default function SelectRoleScreen() {
    const router = useRouter();
    const { setSelectedRole } = useAuth();
    const [selected, setSelected] = useState<UserRole | null>(null);

    const handleContinue = () => {
        if (!selected) return;
        setSelectedRole(selected);
        router.push('/(auth)/login');
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.dark.text} />
            </TouchableOpacity>

            <Text style={styles.title}>¿Cómo usas la app hoy?</Text>
            <Text style={styles.subtitle}>Selecciona tu rol para continuar</Text>

            <ScrollView style={styles.cardsContainer} contentContainerStyle={styles.cardsContent}>
                {roles.map((role) => (
                    <TouchableOpacity
                        key={role.key}
                        style={[
                            styles.card,
                            selected === role.key && styles.cardSelected,
                        ]}
                        onPress={() => setSelected(role.key)}
                        activeOpacity={0.7}
                    >
                        <View style={[styles.iconCircle, selected === role.key && styles.iconCircleSelected]}>
                            <MaterialCommunityIcons
                                name={role.icon as any}
                                size={40}
                                color={selected === role.key ? '#FFF' : Colors.primary}
                            />
                        </View>
                        <Text style={[styles.cardLabel, selected === role.key && styles.cardLabelSelected]}>
                            {role.label}
                        </Text>
                        <Text style={styles.cardDesc}>{role.desc}</Text>
                        {selected === role.key && (
                            <View style={styles.checkBadge}>
                                <MaterialCommunityIcons name="check-circle" size={24} color={Colors.success} />
                            </View>
                        )}
                    </TouchableOpacity>
                ))}
            </ScrollView>

            <View style={styles.bottomContainer}>
                <TouchableOpacity
                    style={[styles.button, !selected && styles.buttonDisabled]}
                    onPress={handleContinue}
                    disabled={!selected}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>Continuar</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.background,
        paddingTop: 60,
    },
    backBtn: {
        paddingHorizontal: 20,
        paddingBottom: 16,
        alignSelf: 'flex-start',
    },
    title: {
        ...Typography.heading1,
        color: Colors.dark.text,
        paddingHorizontal: 24,
        marginBottom: 4,
    },
    subtitle: {
        ...Typography.body,
        color: Colors.dark.textSecondary,
        paddingHorizontal: 24,
        marginBottom: 30,
    },
    cardsContainer: {
        flex: 1,
    },
    cardsContent: {
        paddingHorizontal: 24,
        gap: 16,
    },
    card: {
        backgroundColor: Colors.dark.surface,
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.dark.surfaceMedium,
        position: 'relative',
    },
    cardSelected: {
        borderColor: Colors.primary,
        backgroundColor: Colors.dark.surface,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 6,
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.dark.surfaceMedium,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    iconCircleSelected: {
        backgroundColor: Colors.primary,
    },
    cardLabel: {
        ...Typography.heading3,
        color: Colors.dark.text,
        marginBottom: 4,
    },
    cardLabelSelected: {
        color: Colors.primary,
    },
    cardDesc: {
        ...Typography.bodySmall,
        color: Colors.dark.textSecondary,
        textAlign: 'center',
    },
    checkBadge: {
        position: 'absolute',
        top: 16,
        right: 16,
    },
    bottomContainer: {
        paddingHorizontal: 24,
        paddingBottom: 40,
        paddingTop: 16,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    buttonDisabled: {
        backgroundColor: Colors.dark.surfaceMedium,
        shadowOpacity: 0,
        elevation: 0,
    },
    buttonText: {
        ...Typography.heading3,
        color: '#FFFFFF',
    },
});
