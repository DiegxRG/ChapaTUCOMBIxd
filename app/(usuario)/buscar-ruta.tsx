import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { rutas } from '../../data/mock/rutas';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function BuscarRutaScreen() {
    const router = useRouter();
    const [destino, setDestino] = useState('');
    const [showResults, setShowResults] = useState(false);

    const handleBuscar = () => {
        setShowResults(true);
    };

    // Mock results based on available routes
    const results = rutas.map(r => ({
        ...r,
        tiempoLlegada: `${Math.floor(Math.random() * 15 + 5)} min`,
        busesActivos: Math.floor(Math.random() * 3 + 2),
        distanciaParadero: `${Math.floor(Math.random() * 400 + 100)}m`,
        estado: ['cercano', 'en_camino', 'programado'][Math.floor(Math.random() * 3)] as string,
        precioTramo: r.preciosPorTramo[Math.floor(Math.random() * r.preciosPorTramo.length)],
    }));

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>¿A dónde vas?</Text>
                <Text style={styles.subtitle}>Encuentra tu combi 🚌</Text>

                {/* Campos de búsqueda */}
                <View style={styles.searchCard}>
                    <View style={styles.searchRow}>
                        <View style={[styles.dot, { backgroundColor: Colors.success }]} />
                        <View style={styles.searchInputContainer}>
                            <MaterialCommunityIcons name="crosshairs-gps" size={18} color={Colors.success} />
                            <Text style={styles.gpsText}>Mi ubicación actual</Text>
                        </View>
                    </View>
                    <View style={styles.searchConnector} />
                    <View style={styles.searchRow}>
                        <View style={[styles.dot, { backgroundColor: Colors.error }]} />
                        <View style={styles.searchInputContainer}>
                            <MaterialCommunityIcons name="map-marker" size={18} color={Colors.error} />
                            <TextInput
                                style={styles.searchInput}
                                placeholder="¿A dónde vas?"
                                placeholderTextColor={Colors.dark.textSecondary}
                                value={destino}
                                onChangeText={setDestino}
                            />
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.searchBtn} onPress={handleBuscar} activeOpacity={0.8}>
                    <MaterialCommunityIcons name="magnify" size={22} color="#FFF" />
                    <Text style={styles.searchBtnText}>Buscar combi</Text>
                </TouchableOpacity>

                {/* Resultados */}
                {showResults && (
                    <>
                        <Text style={styles.sectionTitle}>Rutas disponibles</Text>
                        {results.map(r => (
                            <TouchableOpacity
                                key={r.id}
                                style={styles.resultCard}
                                onPress={() => router.push('/(usuario)/detalle-ruta')}
                                activeOpacity={0.7}
                            >
                                <View style={styles.resultHeader}>
                                    <View style={[styles.routeColor, { backgroundColor: r.colorRuta }]} />
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.resultEmpresa}>{r.empresaNombre}</Text>
                                        <Text style={styles.resultRuta}>Ruta {r.numero}</Text>
                                    </View>
                                    <View style={[styles.estadoBadge, {
                                        backgroundColor: r.estado === 'cercano' ? Colors.success + '20' : r.estado === 'en_camino' ? Colors.warning + '20' : Colors.info + '20'
                                    }]}>
                                        <View style={[styles.estadoDot, {
                                            backgroundColor: r.estado === 'cercano' ? Colors.success : r.estado === 'en_camino' ? Colors.warning : Colors.info
                                        }]} />
                                        <Text style={[styles.estadoText, {
                                            color: r.estado === 'cercano' ? Colors.success : r.estado === 'en_camino' ? Colors.warning : Colors.info
                                        }]}>
                                            {r.estado === 'cercano' ? 'Cercano' : r.estado === 'en_camino' ? 'En camino' : 'Programado'}
                                        </Text>
                                    </View>
                                </View>

                                <View style={styles.resultInfo}>
                                    <View style={styles.resultInfoItem}>
                                        <MaterialCommunityIcons name="clock-outline" size={16} color={Colors.dark.textSecondary} />
                                        <Text style={styles.resultInfoText}>Llega en {r.tiempoLlegada}</Text>
                                    </View>
                                    <View style={styles.resultInfoItem}>
                                        <MaterialCommunityIcons name="cash" size={16} color={Colors.primary} />
                                        <Text style={[styles.resultInfoText, { color: Colors.primary, fontWeight: '600' }]}>S/ {r.precioTramo.toFixed(2)}</Text>
                                    </View>
                                    <View style={styles.resultInfoItem}>
                                        <MaterialCommunityIcons name="bus" size={16} color={Colors.dark.textSecondary} />
                                        <Text style={styles.resultInfoText}>{r.busesActivos} activos</Text>
                                    </View>
                                </View>

                                <View style={styles.resultFooter}>
                                    <MaterialCommunityIcons name="walk" size={14} color={Colors.dark.textSecondary} />
                                    <Text style={styles.resultFooterText}>Paradero más cercano a {r.distanciaParadero}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </>
                )}

                {/* Rutas populares antes de buscar */}
                {!showResults && (
                    <>
                        <Text style={styles.sectionTitle}>Rutas populares</Text>
                        {rutas.map(r => (
                            <TouchableOpacity
                                key={r.id}
                                style={styles.popularCard}
                                onPress={() => { setDestino(r.paraderos[r.paraderos.length - 1].nombre); handleBuscar(); }}
                            >
                                <View style={[styles.routeColor, { backgroundColor: r.colorRuta }]} />
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.popularName}>{r.empresaNombre} — Ruta {r.numero}</Text>
                                    <Text style={styles.popularRoute}>{r.paraderos[0].nombre} ↔ {r.paraderos[r.paraderos.length - 1].nombre}</Text>
                                </View>
                                <MaterialCommunityIcons name="chevron-right" size={20} color={Colors.dark.textSecondary} />
                            </TouchableOpacity>
                        ))}
                    </>
                )}

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background },
    scrollContent: { paddingTop: 60, paddingHorizontal: 20 },
    title: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 4 },
    subtitle: { ...Typography.body, color: Colors.dark.textSecondary, marginBottom: 24 },
    searchCard: {
        backgroundColor: Colors.dark.surface, borderRadius: 20, padding: 16, marginBottom: 16,
        borderWidth: 1, borderColor: Colors.dark.surfaceMedium,
    },
    searchRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    dot: { width: 10, height: 10, borderRadius: 5 },
    searchConnector: { width: 2, height: 16, backgroundColor: Colors.dark.surfaceMedium, marginLeft: 4, marginVertical: 4 },
    searchInputContainer: {
        flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8,
        backgroundColor: Colors.dark.surfaceMedium, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 12,
    },
    gpsText: { ...Typography.bodySmall, color: Colors.success },
    searchInput: { flex: 1, ...Typography.bodySmall, color: Colors.dark.text },
    searchBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
        backgroundColor: Colors.primary, paddingVertical: 16, borderRadius: 14, marginBottom: 24,
        shadowColor: Colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 12, elevation: 6,
    },
    searchBtnText: { ...Typography.heading3, color: '#FFF' },
    sectionTitle: { ...Typography.heading3, color: Colors.dark.text, marginBottom: 14 },
    // Result cards
    resultCard: {
        backgroundColor: Colors.dark.surface, borderRadius: 16, padding: 16, marginBottom: 12,
        borderWidth: 1, borderColor: Colors.dark.surfaceMedium,
    },
    resultHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
    routeColor: { width: 4, height: 32, borderRadius: 2 },
    resultEmpresa: { ...Typography.body, color: Colors.dark.text, fontWeight: '600' },
    resultRuta: { ...Typography.caption, color: Colors.dark.textSecondary },
    estadoBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12,
    },
    estadoDot: { width: 6, height: 6, borderRadius: 3 },
    estadoText: { ...Typography.caption },
    resultInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
    resultInfoItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    resultInfoText: { ...Typography.caption, color: Colors.dark.textSecondary },
    resultFooter: { flexDirection: 'row', alignItems: 'center', gap: 4, opacity: 0.7 },
    resultFooterText: { ...Typography.caption, color: Colors.dark.textSecondary },
    // Popular
    popularCard: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: Colors.dark.surface, borderRadius: 14, padding: 14, marginBottom: 8,
    },
    popularName: { ...Typography.bodySmall, color: Colors.dark.text, fontWeight: '600' },
    popularRoute: { ...Typography.caption, color: Colors.dark.textSecondary },
});
