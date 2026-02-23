import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { empresas } from '../../data/mock/empresas';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function EmpresasScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Empresas</Text>
            <View style={styles.searchBar}>
                <MaterialCommunityIcons name="magnify" size={20} color={Colors.dark.textSecondary} />
                <TextInput style={styles.searchInput} placeholder="Buscar empresa..." placeholderTextColor={Colors.dark.textSecondary} />
            </View>

            <FlatList
                data={empresas}
                keyExtractor={item => item.id}
                contentContainerStyle={{ paddingBottom: 100 }}
                renderItem={({ item }) => (
                    <TouchableOpacity
                        style={styles.card}
                        onPress={() => router.push('/(usuario)/empresa-detalle')}
                        activeOpacity={0.7}
                    >
                        {/* Photo strip */}
                        <View style={styles.photoStrip}>
                            {item.fotos.slice(0, 3).map((_, i) => (
                                <View key={i} style={[styles.photoPlaceholder, { backgroundColor: item.colorRepresentativo + '30' }]}>
                                    <MaterialCommunityIcons name="bus" size={24} color={item.colorRepresentativo} />
                                </View>
                            ))}
                        </View>

                        <View style={styles.cardContent}>
                            <Text style={styles.cardName}>{item.nombre}</Text>
                            <Text style={styles.cardSlogan}>{item.slogan}</Text>

                            <View style={styles.cardMeta}>
                                <View style={styles.stars}>
                                    <MaterialCommunityIcons name="star" size={16} color={Colors.warning} />
                                    <Text style={styles.starsText}>{item.valoracion}</Text>
                                    <Text style={styles.starsCount}>({item.totalValoraciones})</Text>
                                </View>
                                <View style={styles.routesBadge}>
                                    <MaterialCommunityIcons name="map-marker-path" size={14} color={Colors.primary} />
                                    <Text style={styles.routesText}>Ruta {item.rutas.join(', ')}</Text>
                                </View>
                                <Text style={styles.flota}>{item.flotaEstimada} vehículos</Text>
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background, paddingTop: 60, paddingHorizontal: 20 },
    title: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 16 },
    searchBar: {
        flexDirection: 'row', alignItems: 'center', gap: 10,
        backgroundColor: Colors.dark.surface, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 16,
    },
    searchInput: { flex: 1, ...Typography.bodySmall, color: Colors.dark.text },
    card: {
        backgroundColor: Colors.dark.surface, borderRadius: 16, marginBottom: 12, overflow: 'hidden',
        borderWidth: 1, borderColor: Colors.dark.surfaceMedium,
    },
    photoStrip: { flexDirection: 'row', gap: 2 },
    photoPlaceholder: { flex: 1, height: 80, justifyContent: 'center', alignItems: 'center' },
    cardContent: { padding: 16 },
    cardName: { ...Typography.heading3, color: Colors.dark.text, marginBottom: 4 },
    cardSlogan: { ...Typography.bodySmall, color: Colors.dark.textSecondary, marginBottom: 12, fontStyle: 'italic' },
    cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
    stars: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    starsText: { ...Typography.bodySmall, color: Colors.warning, fontWeight: '600' },
    starsCount: { ...Typography.caption, color: Colors.dark.textSecondary },
    routesBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        backgroundColor: Colors.primary + '15', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8,
    },
    routesText: { ...Typography.caption, color: Colors.primary },
    flota: { ...Typography.caption, color: Colors.dark.textSecondary },
});
