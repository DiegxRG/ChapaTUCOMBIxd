import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { rutas } from '../../data/mock/rutas';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function DetalleRutaScreen() {
    const router = useRouter();
    const ruta = rutas[0]; // Demo: first route

    return (
        <View style={styles.container}>
            {/* Map placeholder */}
            <View style={styles.mapPlaceholder}>
                <MaterialCommunityIcons name="map" size={48} color={Colors.dark.textSecondary} />
                <Text style={styles.mapText}>Mapa con ruta y buses en tiempo real</Text>
                <Text style={styles.mapNote}>Se mostrará con Google Maps API</Text>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.dark.text} />
                </TouchableOpacity>
            </View>

            {/* Bottom sheet info */}
            <View style={styles.bottomSheet}>
                <View style={styles.handle} />
                <ScrollView showsVerticalScrollIndicator={false}>
                    <Text style={styles.empresa}>{ruta.empresaNombre}</Text>
                    <Text style={styles.rutaNum}>Ruta {ruta.numero}</Text>

                    {/* Bus más cercano */}
                    <View style={styles.busCard}>
                        <View style={styles.busIconCircle}>
                            <MaterialCommunityIcons name="bus" size={24} color={Colors.primary} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.busTitle}>Bus más cercano</Text>
                            <Text style={styles.busDetail}>Llega en 8 min — a 2 paradas</Text>
                        </View>
                        <View style={styles.pulseDot} />
                    </View>

                    <View style={styles.busCard}>
                        <View style={[styles.busIconCircle, { backgroundColor: Colors.dark.surfaceMedium }]}>
                            <MaterialCommunityIcons name="bus-clock" size={24} color={Colors.dark.textSecondary} />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.busTitle}>Siguiente bus</Text>
                            <Text style={styles.busDetail}>Llega en 23 min — puedes esperar tranquilo</Text>
                        </View>
                    </View>

                    {/* Info */}
                    <View style={styles.infoRow}>
                        <View style={styles.infoItem}>
                            <MaterialCommunityIcons name="cash" size={20} color={Colors.primary} />
                            <Text style={styles.infoLabel}>Precio</Text>
                            <Text style={styles.infoValue}>S/ 2.50</Text>
                        </View>
                        <View style={styles.infoItem}>
                            <MaterialCommunityIcons name="map-marker" size={20} color={Colors.primary} />
                            <Text style={styles.infoLabel}>Paradero</Text>
                            <Text style={styles.infoValue}>Comas Norte</Text>
                        </View>
                        <View style={styles.infoItem}>
                            <MaterialCommunityIcons name="walk" size={20} color={Colors.primary} />
                            <Text style={styles.infoLabel}>Distancia</Text>
                            <Text style={styles.infoValue}>200m</Text>
                        </View>
                    </View>

                    {/* Paraderos */}
                    <Text style={styles.sectionTitle}>Paraderos de la ruta</Text>
                    {ruta.paraderos.map((p, i) => (
                        <View key={p.id} style={styles.paraderoRow}>
                            <View style={[styles.paraderoDot, i === 0 && { backgroundColor: Colors.success }, i === ruta.paraderos.length - 1 && { backgroundColor: Colors.error }]} />
                            <Text style={styles.paraderoName}>{p.nombre}</Text>
                        </View>
                    ))}

                    {/* Pagar */}
                    <TouchableOpacity style={styles.payBtn} activeOpacity={0.8}>
                        <MaterialCommunityIcons name="cash-multiple" size={22} color="#FFF" />
                        <Text style={styles.payBtnText}>Pagar con Lukitas — S/ 2.50</Text>
                    </TouchableOpacity>
                    <View style={{ height: 30 }} />
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background },
    mapPlaceholder: {
        height: '40%', backgroundColor: Colors.dark.surface, justifyContent: 'center', alignItems: 'center',
        borderWidth: 1, borderColor: Colors.dark.surfaceMedium, position: 'relative',
    },
    mapText: { ...Typography.body, color: Colors.dark.textSecondary, marginTop: 8 },
    mapNote: { ...Typography.caption, color: Colors.dark.textSecondary, opacity: 0.5 },
    backBtn: {
        position: 'absolute', top: 60, left: 20, width: 40, height: 40, borderRadius: 20,
        backgroundColor: Colors.dark.surface, justifyContent: 'center', alignItems: 'center',
    },
    bottomSheet: {
        flex: 1, backgroundColor: Colors.dark.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24,
        paddingHorizontal: 20, paddingTop: 12, marginTop: -20,
    },
    handle: {
        width: 40, height: 4, borderRadius: 2, backgroundColor: Colors.dark.surfaceMedium,
        alignSelf: 'center', marginBottom: 16,
    },
    empresa: { ...Typography.heading2, color: Colors.dark.text },
    rutaNum: { ...Typography.body, color: Colors.dark.textSecondary, marginBottom: 16 },
    busCard: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: Colors.dark.background, borderRadius: 14, padding: 14, marginBottom: 8,
    },
    busIconCircle: {
        width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.primary + '20',
        justifyContent: 'center', alignItems: 'center',
    },
    busTitle: { ...Typography.body, color: Colors.dark.text, fontWeight: '600' },
    busDetail: { ...Typography.caption, color: Colors.dark.textSecondary },
    pulseDot: {
        width: 10, height: 10, borderRadius: 5, backgroundColor: Colors.success,
    },
    infoRow: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 16 },
    infoItem: { alignItems: 'center', gap: 4 },
    infoLabel: { ...Typography.caption, color: Colors.dark.textSecondary },
    infoValue: { ...Typography.body, color: Colors.dark.text, fontWeight: '600' },
    sectionTitle: { ...Typography.heading3, color: Colors.dark.text, marginBottom: 12 },
    paraderoRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
    paraderoDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.primary },
    paraderoName: { ...Typography.bodySmall, color: Colors.dark.text },
    payBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
        backgroundColor: Colors.primary, paddingVertical: 16, borderRadius: 14, marginTop: 20,
    },
    payBtnText: { ...Typography.heading3, color: '#FFF' },
});
