import React, { useState } from 'react';
import {
    View, Text, StyleSheet, TouchableOpacity,
    TextInput, ActivityIndicator, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function RegisterScreen() {
    const router = useRouter();
    const { register, selectedRole, isLoading } = useAuth();
    const [form, setForm] = useState({
        nombre: '',
        dni: '',
        celular: '',
        email: '',
        password: '',
        placa: '',
        tipoVehiculo: 'combi',
        empresa: '',
        numeroRuta: '',
    });

    const isChofer = selectedRole === 'chofer';
    const isCobrador = selectedRole === 'cobrador';

    const updateField = (key: string, value: string) => setForm(p => ({ ...p, [key]: value }));

    const handleRegister = async () => {
        await register(form);
        // Navegar al dashboard del rol
        const dest = selectedRole === 'chofer' ? '/(chofer)/dashboard'
            : selectedRole === 'cobrador' ? '/(cobrador)/cobrar'
                : '/(usuario)/buscar-ruta';
        router.replace(dest as any);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.dark.text} />
            </TouchableOpacity>

            <Text style={styles.title}>Crear cuenta</Text>
            <Text style={styles.subtitle}>
                Registro como {selectedRole === 'chofer' ? 'Chofer 🚗' : selectedRole === 'cobrador' ? 'Cobrador 🎫' : 'Pasajero 👤'}
            </Text>

            <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Campos comunes */}
                <Text style={styles.sectionLabel}>Datos personales</Text>

                <View style={styles.inputContainer}>
                    <MaterialCommunityIcons name="account-outline" size={20} color={Colors.dark.textSecondary} />
                    <TextInput style={styles.input} placeholder="Nombre completo" placeholderTextColor={Colors.dark.textSecondary} value={form.nombre} onChangeText={v => updateField('nombre', v)} />
                </View>

                {(isChofer || isCobrador) && (
                    <View style={styles.inputContainer}>
                        <MaterialCommunityIcons name="card-account-details-outline" size={20} color={Colors.dark.textSecondary} />
                        <TextInput style={styles.input} placeholder="DNI" placeholderTextColor={Colors.dark.textSecondary} value={form.dni} onChangeText={v => updateField('dni', v)} keyboardType="numeric" />
                    </View>
                )}

                <View style={styles.inputContainer}>
                    <MaterialCommunityIcons name="cellphone" size={20} color={Colors.dark.textSecondary} />
                    <TextInput style={styles.input} placeholder="Número de celular" placeholderTextColor={Colors.dark.textSecondary} value={form.celular} onChangeText={v => updateField('celular', v)} keyboardType="phone-pad" />
                </View>

                <View style={styles.inputContainer}>
                    <MaterialCommunityIcons name="email-outline" size={20} color={Colors.dark.textSecondary} />
                    <TextInput style={styles.input} placeholder="Correo electrónico" placeholderTextColor={Colors.dark.textSecondary} value={form.email} onChangeText={v => updateField('email', v)} keyboardType="email-address" autoCapitalize="none" />
                </View>

                <View style={styles.inputContainer}>
                    <MaterialCommunityIcons name="lock-outline" size={20} color={Colors.dark.textSecondary} />
                    <TextInput style={styles.input} placeholder="Contraseña" placeholderTextColor={Colors.dark.textSecondary} value={form.password} onChangeText={v => updateField('password', v)} secureTextEntry />
                </View>

                {/* Campos del chofer */}
                {isChofer && (
                    <>
                        <Text style={[styles.sectionLabel, { marginTop: 24 }]}>Datos del vehículo</Text>

                        <View style={styles.inputContainer}>
                            <MaterialCommunityIcons name="car" size={20} color={Colors.dark.textSecondary} />
                            <TextInput style={styles.input} placeholder="Placa del vehículo" placeholderTextColor={Colors.dark.textSecondary} value={form.placa} onChangeText={v => updateField('placa', v)} autoCapitalize="characters" />
                        </View>

                        <View style={styles.inputContainer}>
                            <MaterialCommunityIcons name="bus" size={20} color={Colors.dark.textSecondary} />
                            <TextInput style={styles.input} placeholder="Tipo (combi, bus, micro, colectivo)" placeholderTextColor={Colors.dark.textSecondary} value={form.tipoVehiculo} onChangeText={v => updateField('tipoVehiculo', v)} />
                        </View>

                        <View style={styles.inputContainer}>
                            <MaterialCommunityIcons name="domain" size={20} color={Colors.dark.textSecondary} />
                            <TextInput style={styles.input} placeholder="Nombre de empresa" placeholderTextColor={Colors.dark.textSecondary} value={form.empresa} onChangeText={v => updateField('empresa', v)} />
                        </View>

                        <View style={styles.inputContainer}>
                            <MaterialCommunityIcons name="map-marker-path" size={20} color={Colors.dark.textSecondary} />
                            <TextInput style={styles.input} placeholder="Número de ruta" placeholderTextColor={Colors.dark.textSecondary} value={form.numeroRuta} onChangeText={v => updateField('numeroRuta', v)} keyboardType="numeric" />
                        </View>
                    </>
                )}

                <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={isLoading} activeOpacity={0.8}>
                    {isLoading ? (
                        <ActivityIndicator color="#FFF" />
                    ) : (
                        <Text style={styles.buttonText}>Registrarme</Text>
                    )}
                </TouchableOpacity>

                <View style={{ height: 40 }} />
            </ScrollView>
        </KeyboardAvoidingView>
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
        paddingBottom: 8,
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
        marginBottom: 24,
    },
    scroll: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
        gap: 12,
        paddingBottom: 20,
    },
    sectionLabel: {
        ...Typography.caption,
        color: Colors.primary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 4,
        marginTop: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.dark.surface,
        borderRadius: 14,
        paddingHorizontal: 16,
        paddingVertical: 4,
        borderWidth: 1,
        borderColor: Colors.dark.surfaceMedium,
        gap: 12,
    },
    input: {
        flex: 1,
        ...Typography.body,
        color: Colors.dark.text,
        paddingVertical: 14,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: 'center',
        marginTop: 20,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 6,
    },
    buttonText: {
        ...Typography.heading3,
        color: '#FFF',
    },
});
