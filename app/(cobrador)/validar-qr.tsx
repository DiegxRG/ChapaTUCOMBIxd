import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function ValidarQRScreen() {
    return (
        <View style={styles.container}>
            <View style={styles.camera}>
                <MaterialCommunityIcons name="camera-outline" size={64} color={Colors.dark.textSecondary} />
                <Text style={styles.title}>Escáner QR</Text>
                <Text style={styles.subtitle}>Apunta la cámara al ticket del pasajero</Text>
                {/* Frame */}
                <View style={styles.scanFrame}>
                    <View style={[styles.corner, styles.topLeft]} />
                    <View style={[styles.corner, styles.topRight]} />
                    <View style={[styles.corner, styles.bottomLeft]} />
                    <View style={[styles.corner, styles.bottomRight]} />
                </View>
                <Text style={styles.note}>Se habilitará con acceso a cámara en dispositivo real</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background },
    camera: {
        flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40,
    },
    title: { ...Typography.heading2, color: Colors.dark.text, marginTop: 16, marginBottom: 4 },
    subtitle: { ...Typography.body, color: Colors.dark.textSecondary, textAlign: 'center', marginBottom: 40 },
    scanFrame: {
        width: 240, height: 240, position: 'relative', marginBottom: 24,
    },
    corner: {
        position: 'absolute', width: 40, height: 40,
        borderColor: Colors.primary, borderWidth: 3,
    },
    topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 12 },
    topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 12 },
    bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 12 },
    bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 12 },
    note: { ...Typography.caption, color: Colors.dark.textSecondary, textAlign: 'center', opacity: 0.6 },
});
