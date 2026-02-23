import React, { useState } from 'react';
import {
    View, Text, StyleSheet, TouchableOpacity,
    TextInput, ActivityIndicator, KeyboardAvoidingView, Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function LoginScreen() {
    const router = useRouter();
    const { loginDemo, selectedRole, isLoading } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const roleName = selectedRole === 'chofer' ? 'Chofer' : selectedRole === 'cobrador' ? 'Cobrador' : 'Pasajero';

    const navigateToRole = () => {
        const dest = selectedRole === 'chofer' ? '/(chofer)/dashboard'
            : selectedRole === 'cobrador' ? '/(cobrador)/cobrar'
                : '/(usuario)/buscar-ruta';
        router.replace(dest as any);
    };

    const handleLogin = async () => {
        await loginDemo(); // Mock: cualquier dato o vacío funciona
        navigateToRole();
    };

    const handleDemo = async () => {
        await loginDemo();
        navigateToRole();
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.dark.text} />
            </TouchableOpacity>

            <View style={styles.header}>
                <View style={styles.roleBadge}>
                    <MaterialCommunityIcons
                        name={selectedRole === 'chofer' ? 'steering' : selectedRole === 'cobrador' ? 'ticket-outline' : 'account-outline'}
                        size={20}
                        color={Colors.primary}
                    />
                    <Text style={styles.roleBadgeText}>{roleName}</Text>
                </View>
                <Text style={styles.title}>Inicia sesión</Text>
                <Text style={styles.subtitle}>Ingresa tus datos para continuar</Text>
            </View>

            <View style={styles.form}>
                <View style={styles.inputContainer}>
                    <MaterialCommunityIcons name="email-outline" size={20} color={Colors.dark.textSecondary} />
                    <TextInput
                        style={styles.input}
                        placeholder="Correo electrónico"
                        placeholderTextColor={Colors.dark.textSecondary}
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />
                </View>

                <View style={styles.inputContainer}>
                    <MaterialCommunityIcons name="lock-outline" size={20} color={Colors.dark.textSecondary} />
                    <TextInput
                        style={styles.input}
                        placeholder="Contraseña"
                        placeholderTextColor={Colors.dark.textSecondary}
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!showPassword}
                    />
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <MaterialCommunityIcons
                            name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                            size={20}
                            color={Colors.dark.textSecondary}
                        />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.button} onPress={handleLogin} disabled={isLoading} activeOpacity={0.8}>
                    {isLoading ? (
                        <ActivityIndicator color="#FFF" />
                    ) : (
                        <Text style={styles.buttonText}>Ingresar</Text>
                    )}
                </TouchableOpacity>

                <View style={styles.divider}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>o</Text>
                    <View style={styles.dividerLine} />
                </View>

                <TouchableOpacity style={styles.demoButton} onPress={handleDemo} disabled={isLoading} activeOpacity={0.8}>
                    <MaterialCommunityIcons name="rocket-launch-outline" size={20} color={Colors.primary} />
                    <Text style={styles.demoButtonText}>Entrar como demo</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerText}>¿No tienes cuenta? </Text>
                <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
                    <Text style={styles.footerLink}>Regístrate</Text>
                </TouchableOpacity>
            </View>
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
        paddingBottom: 16,
        alignSelf: 'flex-start',
    },
    header: {
        paddingHorizontal: 24,
        marginBottom: 40,
    },
    roleBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.dark.surface,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
        alignSelf: 'flex-start',
        marginBottom: 20,
        gap: 6,
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    roleBadgeText: {
        ...Typography.caption,
        color: Colors.primary,
    },
    title: {
        ...Typography.heading1,
        color: Colors.dark.text,
        marginBottom: 4,
    },
    subtitle: {
        ...Typography.body,
        color: Colors.dark.textSecondary,
    },
    form: {
        paddingHorizontal: 24,
        gap: 16,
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
        paddingVertical: 16,
    },
    button: {
        backgroundColor: Colors.primary,
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: 'center',
        marginTop: 8,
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
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 8,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.dark.surfaceMedium,
    },
    dividerText: {
        ...Typography.caption,
        color: Colors.dark.textSecondary,
        marginHorizontal: 16,
    },
    demoButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 18,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: Colors.primary,
        gap: 8,
    },
    demoButtonText: {
        ...Typography.heading3,
        color: Colors.primary,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        position: 'absolute',
        bottom: 40,
        left: 0,
        right: 0,
    },
    footerText: {
        ...Typography.body,
        color: Colors.dark.textSecondary,
    },
    footerLink: {
        ...Typography.body,
        color: Colors.primary,
        fontWeight: '600',
    },
});
