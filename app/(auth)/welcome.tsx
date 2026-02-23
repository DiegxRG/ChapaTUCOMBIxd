import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';
import { useAuth } from '../../context/AuthContext';

const { width, height } = Dimensions.get('window');

export default function WelcomeScreen() {
    const router = useRouter();
    const { logout } = useAuth();

    // Limpiar sesión anterior al llegar al welcome
    useEffect(() => {
        logout();
    }, []);

    return (
        <View style={styles.container}>
            {/* Logo y branding */}
            <View style={styles.logoContainer}>
                <View style={styles.logoCircle}>
                    <MaterialCommunityIcons name="bus" size={64} color={Colors.primary} />
                </View>
                <Text style={styles.title}>Chapa Tu Combi</Text>
                <Text style={styles.slogan}>Chapa tu combi, llega a tiempo</Text>
            </View>

            {/* Decoración */}
            <View style={styles.decorContainer}>
                <View style={styles.routeLine} />
                <View style={[styles.dot, { top: '20%', left: '15%' }]} />
                <View style={[styles.dot, { top: '40%', left: '75%' }]} />
                <View style={[styles.dot, { top: '60%', left: '30%' }]} />
                <View style={[styles.dotLarge, { top: '30%', right: '20%' }]}>
                    <MaterialCommunityIcons name="map-marker" size={20} color={Colors.primary} />
                </View>
                <View style={[styles.dotLarge, { bottom: '30%', left: '20%' }]}>
                    <MaterialCommunityIcons name="map-marker-path" size={20} color={Colors.primaryLight} />
                </View>
            </View>

            {/* Botón principal */}
            <View style={styles.bottomContainer}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push('/(auth)/select-role')}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>Comenzar</Text>
                    <MaterialCommunityIcons name="arrow-right" size={22} color="#FFF" />
                </TouchableOpacity>

                <Text style={styles.version}>Demo MVP — Perú 🇵🇪</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.background,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 60,
    },
    logoContainer: {
        alignItems: 'center',
        marginTop: 80,
    },
    logoCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: Colors.dark.surface,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: Colors.primary,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 10,
        marginBottom: 24,
    },
    title: {
        ...Typography.heading1,
        color: Colors.dark.text,
        fontSize: 32,
        marginBottom: 8,
    },
    slogan: {
        ...Typography.body,
        color: Colors.dark.textSecondary,
        fontStyle: 'italic',
    },
    decorContainer: {
        flex: 1,
        width: '100%',
        position: 'relative',
    },
    routeLine: {
        position: 'absolute',
        top: '25%',
        left: '10%',
        width: '80%',
        height: 2,
        backgroundColor: Colors.dark.surfaceMedium,
        transform: [{ rotate: '15deg' }],
    },
    dot: {
        position: 'absolute',
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.primary,
        opacity: 0.3,
    },
    dotLarge: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.dark.surface,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 0.5,
    },
    bottomContainer: {
        width: '100%',
        paddingHorizontal: 32,
        alignItems: 'center',
    },
    button: {
        width: '100%',
        backgroundColor: Colors.primary,
        paddingVertical: 18,
        borderRadius: 16,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    buttonText: {
        ...Typography.heading3,
        color: '#FFFFFF',
    },
    version: {
        ...Typography.caption,
        color: Colors.dark.textSecondary,
        marginTop: 16,
        opacity: 0.6,
    },
});
