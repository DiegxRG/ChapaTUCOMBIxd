import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function VincularScreen() {
    const router = useRouter();
    const [code, setCode] = useState('');
    const [vinculado, setVinculado] = useState(false);

    const handleVincular = () => {
        if (code.length === 6) {
            setVinculado(true);
        }
    };

    if (vinculado) {
        return (
            <View style={styles.container}>
                <View style={styles.successContainer}>
                    <View style={styles.successCircle}>
                        <MaterialCommunityIcons name="check" size={48} color={Colors.success} />
                    </View>
                    <Text style={styles.successTitle}>¡Vinculación exitosa!</Text>
                    <View style={styles.infoCard}>
                        <View style={styles.infoRow}>
                            <MaterialCommunityIcons name="account" size={20} color={Colors.primary} />
                            <Text style={styles.infoLabel}>Chofer:</Text>
                            <Text style={styles.infoValue}>Carlos Mendoza</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <MaterialCommunityIcons name="domain" size={20} color={Colors.primary} />
                            <Text style={styles.infoLabel}>Empresa:</Text>
                            <Text style={styles.infoValue}>El Veloz del Norte</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <MaterialCommunityIcons name="map-marker-path" size={20} color={Colors.primary} />
                            <Text style={styles.infoLabel}>Ruta:</Text>
                            <Text style={styles.infoValue}>301 — Ancón ↔ Lima Centro</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.button} onPress={() => router.replace('/(cobrador)/cobrar')}>
                        <Text style={styles.buttonText}>Comenzar jornada</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <MaterialCommunityIcons name="link-variant" size={64} color={Colors.primary} style={{ marginBottom: 16 }} />
                <Text style={styles.title}>Vincular con chofer</Text>
                <Text style={styles.subtitle}>Ingresa el código de 6 dígitos que te dio el chofer</Text>

                <View style={styles.codeInput}>
                    <TextInput
                        style={styles.input}
                        value={code}
                        onChangeText={(t) => setCode(t.replace(/[^0-9]/g, '').slice(0, 6))}
                        keyboardType="numeric"
                        maxLength={6}
                        placeholder="000000"
                        placeholderTextColor={Colors.dark.surfaceMedium}
                        textAlign="center"
                    />
                </View>

                <TouchableOpacity
                    style={[styles.button, code.length < 6 && styles.buttonDisabled]}
                    onPress={handleVincular}
                    disabled={code.length < 6}
                >
                    <Text style={styles.buttonText}>Vincular</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background, justifyContent: 'center', padding: 24 },
    content: { alignItems: 'center' },
    title: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 8, textAlign: 'center' },
    subtitle: { ...Typography.body, color: Colors.dark.textSecondary, textAlign: 'center', marginBottom: 32 },
    codeInput: {
        backgroundColor: Colors.dark.surface, borderRadius: 16, padding: 4, marginBottom: 24,
        borderWidth: 2, borderColor: Colors.primary + '40', width: '80%',
    },
    input: {
        fontSize: 36, fontWeight: '700', color: Colors.primary,
        paddingVertical: 16, letterSpacing: 12,
    },
    button: {
        backgroundColor: Colors.primary, paddingVertical: 18, paddingHorizontal: 48,
        borderRadius: 14, width: '80%', alignItems: 'center',
    },
    buttonDisabled: { backgroundColor: Colors.dark.surfaceMedium },
    buttonText: { ...Typography.heading3, color: '#FFF' },
    // Success state
    successContainer: { alignItems: 'center' },
    successCircle: {
        width: 100, height: 100, borderRadius: 50,
        backgroundColor: Colors.success + '20', justifyContent: 'center', alignItems: 'center',
        marginBottom: 20, borderWidth: 2, borderColor: Colors.success,
    },
    successTitle: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 24 },
    infoCard: {
        backgroundColor: Colors.dark.surface, borderRadius: 16, padding: 20,
        width: '100%', marginBottom: 24, gap: 12,
    },
    infoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    infoLabel: { ...Typography.bodySmall, color: Colors.dark.textSecondary },
    infoValue: { ...Typography.body, color: Colors.dark.text, flex: 1 },
});
