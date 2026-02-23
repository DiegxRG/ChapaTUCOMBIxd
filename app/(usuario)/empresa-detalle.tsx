import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { empresas } from '../../data/mock/empresas';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function EmpresaDetalleScreen() {
    const router = useRouter();
    const empresa = empresas[0]; // Demo

    const starDist = [
        { stars: 5, count: 120 },
        { stars: 4, count: 75 },
        { stars: 3, count: 25 },
        { stars: 2, count: 10 },
        { stars: 1, count: 4 },
    ];
    const maxCount = Math.max(...starDist.map(d => d.count));

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
                    <MaterialCommunityIcons name="arrow-left" size={24} color={Colors.dark.text} />
                </TouchableOpacity>

                {/* Gallery */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.gallery}>
                    {empresa.fotos.map((_, i) => (
                        <View key={i} style={[styles.galleryItem, { backgroundColor: empresa.colorRepresentativo + '20' }]}>
                            <MaterialCommunityIcons name="bus" size={32} color={empresa.colorRepresentativo} />
                        </View>
                    ))}
                </ScrollView>

                <Text style={styles.name}>{empresa.nombre}</Text>
                <Text style={styles.slogan}>{empresa.slogan}</Text>

                {/* Info */}
                <View style={styles.infoRow}>
                    <View style={styles.infoItem}>
                        <Text style={styles.infoValue}>{empresa.anioFundacion}</Text>
                        <Text style={styles.infoLabel}>Fundada</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <Text style={styles.infoValue}>{empresa.flotaEstimada}</Text>
                        <Text style={styles.infoLabel}>Vehículos</Text>
                    </View>
                    <View style={styles.infoItem}>
                        <Text style={styles.infoValue}>{empresa.valoracion}</Text>
                        <Text style={styles.infoLabel}>Valoración</Text>
                    </View>
                </View>

                {/* Rating distribution */}
                <Text style={styles.sectionTitle}>Valoraciones</Text>
                <View style={styles.ratingCard}>
                    {starDist.map(d => (
                        <View key={d.stars} style={styles.ratingRow}>
                            <Text style={styles.starLabel}>{d.stars} ⭐</Text>
                            <View style={styles.barBg}>
                                <View style={[styles.barFill, { width: `${(d.count / maxCount) * 100}%` }]} />
                            </View>
                            <Text style={styles.countLabel}>{d.count}</Text>
                        </View>
                    ))}
                </View>

                {/* Comentarios */}
                <Text style={styles.sectionTitle}>Comentarios</Text>
                {empresa.comentarios.map(c => (
                    <View key={c.id} style={styles.commentCard}>
                        <View style={styles.commentHeader}>
                            <View style={styles.avatar}>
                                <Text style={styles.avatarText}>{c.usuario[0]}</Text>
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.commentUser}>{c.usuario}</Text>
                                <View style={styles.commentStars}>
                                    {[1, 2, 3, 4, 5].map(s => (
                                        <MaterialCommunityIcons key={s} name={s <= c.estrellas ? 'star' : 'star-outline'} size={14} color={Colors.warning} />
                                    ))}
                                </View>
                            </View>
                            <Text style={styles.commentDate}>{c.fecha}</Text>
                        </View>
                        <Text style={styles.commentText}>{c.texto}</Text>
                    </View>
                ))}

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background },
    scrollContent: { paddingTop: 60, paddingHorizontal: 20 },
    backBtn: { marginBottom: 16 },
    gallery: { marginBottom: 16 },
    galleryItem: {
        width: 140, height: 100, borderRadius: 14, marginRight: 10,
        justifyContent: 'center', alignItems: 'center',
    },
    name: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 4 },
    slogan: { ...Typography.body, color: Colors.dark.textSecondary, fontStyle: 'italic', marginBottom: 20 },
    infoRow: {
        flexDirection: 'row', justifyContent: 'space-around',
        backgroundColor: Colors.dark.surface, borderRadius: 16, padding: 20, marginBottom: 24,
    },
    infoItem: { alignItems: 'center' },
    infoValue: { ...Typography.heading2, color: Colors.primary },
    infoLabel: { ...Typography.caption, color: Colors.dark.textSecondary },
    sectionTitle: { ...Typography.heading3, color: Colors.dark.text, marginBottom: 12 },
    ratingCard: { backgroundColor: Colors.dark.surface, borderRadius: 14, padding: 16, marginBottom: 24 },
    ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
    starLabel: { ...Typography.caption, color: Colors.dark.text, width: 40 },
    barBg: { flex: 1, height: 8, borderRadius: 4, backgroundColor: Colors.dark.surfaceMedium },
    barFill: { height: 8, borderRadius: 4, backgroundColor: Colors.primary },
    countLabel: { ...Typography.caption, color: Colors.dark.textSecondary, width: 30, textAlign: 'right' },
    commentCard: {
        backgroundColor: Colors.dark.surface, borderRadius: 14, padding: 14, marginBottom: 8,
    },
    commentHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
    avatar: {
        width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.primary + '30',
        justifyContent: 'center', alignItems: 'center',
    },
    avatarText: { ...Typography.body, color: Colors.primary, fontWeight: '700' },
    commentUser: { ...Typography.bodySmall, color: Colors.dark.text, fontWeight: '600' },
    commentStars: { flexDirection: 'row', gap: 1 },
    commentDate: { ...Typography.caption, color: Colors.dark.textSecondary },
    commentText: { ...Typography.bodySmall, color: Colors.dark.textSecondary },
});
