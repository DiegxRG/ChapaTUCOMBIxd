import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { rutas } from '../../data/mock/rutas';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function RutaChofer() {
    const { user } = useAuth();
    const ruta = rutas.find(r => r.numero === (user?.numeroRuta || '301')) || rutas[0];

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Mi Ruta</Text>
                <View style={styles.routeHeader}>
                    <View style={[styles.routeColor, { backgroundColor: ruta.colorRuta }]} />
                    <View>
                        <Text style={styles.routeNumber}>Ruta {ruta.numero}</Text>
                        <Text style={styles.routeEmpresa}>{ruta.empresaNombre}</Text>
                    </View>
                    <View style={styles.timeBadge}>
                        <MaterialCommunityIcons name="clock-outline" size={14} color={Colors.primary} />
                        <Text style={styles.timeText}>{ruta.tiempoTotalEstimado}</Text>
                    </View>
                </View>

                {/* Mapa placeholder */}
                <View style={styles.mapPlaceholder}>
                    <MaterialCommunityIcons name="map-outline" size={48} color={Colors.dark.textSecondary} />
                    <Text style={styles.mapText}>Mapa con ruta trazada</Text>
                    <Text style={styles.mapSubtext}>Se mostrará con Google Maps API</Text>
                </View>

                {/* Horario */}
                <View style={styles.infoCard}>
                    <MaterialCommunityIcons name="clock-outline" size={20} color={Colors.primary} />
                    <Text style={styles.infoText}>{ruta.horarioSalida}</Text>
                </View>

                {/* Paraderos */}
                <Text style={styles.sectionTitle}>Paraderos</Text>
                {ruta.paraderos.map((paradero, index) => (
                    <View key={paradero.id} style={styles.paraderoItem}>
                        <View style={styles.paraderoLine}>
                            <View style={[styles.paraderoDot, index === 0 && styles.dotFirst, index === ruta.paraderos.length - 1 && styles.dotLast]} />
                            {index < ruta.paraderos.length - 1 && <View style={styles.paraderoConnector} />}
                        </View>
                        <View style={styles.paraderoContent}>
                            <Text style={styles.paraderoName}>{paradero.nombre}</Text>
                            {index < ruta.preciosPorTramo.length && (
                                <View style={styles.precioBadge}>
                                    <Text style={styles.precioText}>S/ {ruta.preciosPorTramo[index].toFixed(2)} al siguiente</Text>
                                </View>
                            )}
                        </View>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background },
    scrollContent: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 100 },
    title: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 16 },
    routeHeader: {
        flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 20,
        backgroundColor: Colors.dark.surface, borderRadius: 16, padding: 16,
    },
    routeColor: { width: 6, height: 40, borderRadius: 3 },
    routeNumber: { ...Typography.heading3, color: Colors.dark.text },
    routeEmpresa: { ...Typography.bodySmall, color: Colors.dark.textSecondary },
    timeBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        marginLeft: 'auto', backgroundColor: Colors.dark.surfaceMedium,
        paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12,
    },
    timeText: { ...Typography.caption, color: Colors.primary },
    mapPlaceholder: {
        height: 200, backgroundColor: Colors.dark.surface, borderRadius: 16,
        justifyContent: 'center', alignItems: 'center', marginBottom: 16,
        borderWidth: 1, borderColor: Colors.dark.surfaceMedium, borderStyle: 'dashed',
    },
    mapText: { ...Typography.body, color: Colors.dark.textSecondary, marginTop: 8 },
    mapSubtext: { ...Typography.caption, color: Colors.dark.textSecondary, opacity: 0.6 },
    infoCard: {
        flexDirection: 'row', alignItems: 'center', gap: 10,
        backgroundColor: Colors.dark.surface, borderRadius: 12, padding: 14, marginBottom: 20,
    },
    infoText: { ...Typography.bodySmall, color: Colors.dark.text },
    sectionTitle: { ...Typography.heading3, color: Colors.dark.text, marginBottom: 16 },
    paraderoItem: { flexDirection: 'row', marginBottom: 0 },
    paraderoLine: { width: 30, alignItems: 'center' },
    paraderoDot: {
        width: 12, height: 12, borderRadius: 6,
        backgroundColor: Colors.primary, borderWidth: 2, borderColor: Colors.primaryDark,
        zIndex: 1,
    },
    dotFirst: { backgroundColor: Colors.success, borderColor: Colors.success },
    dotLast: { backgroundColor: Colors.error, borderColor: Colors.error },
    paraderoConnector: {
        width: 2, flex: 1, backgroundColor: Colors.dark.surfaceMedium, minHeight: 40,
    },
    paraderoContent: { flex: 1, paddingLeft: 12, paddingBottom: 20 },
    paraderoName: { ...Typography.body, color: Colors.dark.text, marginBottom: 4 },
    precioBadge: {
        backgroundColor: Colors.primary + '15', paddingHorizontal: 10,
        paddingVertical: 4, borderRadius: 8, alignSelf: 'flex-start',
    },
    precioText: { ...Typography.caption, color: Colors.primary },
});
