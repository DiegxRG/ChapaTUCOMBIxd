import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { rutas } from '../../data/mock/rutas';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function CobradorModeScreen() {
    const router = useRouter();
    const ruta = rutas[0]; // Uses chofer's route
    const [origenIdx, setOrigenIdx] = useState(0);
    const [destinoIdx, setDestinoIdx] = useState(1);
    const [showSuccess, setShowSuccess] = useState(false);
    const [lastCobro, setLastCobro] = useState<{ tipo: string, monto: number } | null>(null);

    const precio = ruta.preciosPorTramo.slice(origenIdx, destinoIdx).reduce((a, b) => a + b, 0);

    const handleCobro = (tipo: 'efectivo' | 'virtual') => {
        if (tipo === 'efectivo') {
            Alert.alert(
                '💵 Cobro Efectivo',
                `Cobrar S/ ${precio.toFixed(2)} en efectivo\n${ruta.paraderos[origenIdx].nombre} → ${ruta.paraderos[destinoIdx]?.nombre}`,
                [
                    { text: 'Cancelar', style: 'cancel' },
                    {
                        text: 'Confirmar',
                        onPress: () => {
                            setLastCobro({ tipo: 'efectivo', monto: precio });
                            setShowSuccess(true);
                            setTimeout(() => setShowSuccess(false), 2500);
                        },
                    },
                ]
            );
        } else {
            setLastCobro({ tipo: 'virtual', monto: precio });
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 2500);
        }
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <MaterialCommunityIcons name="close" size={24} color={Colors.dark.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Modo Cobrador Activo</Text>
                <View style={styles.activeBadge}>
                    <View style={styles.activeDot} />
                    <Text style={styles.activeText}>Activo</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Selector de tramo */}
                <Text style={styles.sectionTitle}>Seleccionar tramo</Text>
                <Text style={styles.label}>Desde</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
                    {ruta.paraderos.map((p, i) => (
                        <TouchableOpacity
                            key={p.id}
                            style={[styles.chip, origenIdx === i && styles.chipSelected]}
                            onPress={() => { setOrigenIdx(i); if (i >= destinoIdx) setDestinoIdx(i + 1); }}
                        >
                            <Text style={[styles.chipText, origenIdx === i && styles.chipTextSelected]}>{p.nombre}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <Text style={styles.label}>Hasta</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
                    {ruta.paraderos.map((p, i) => (
                        i > origenIdx && (
                            <TouchableOpacity
                                key={p.id}
                                style={[styles.chip, destinoIdx === i && styles.chipSelected]}
                                onPress={() => setDestinoIdx(i)}
                            >
                                <Text style={[styles.chipText, destinoIdx === i && styles.chipTextSelected]}>{p.nombre}</Text>
                            </TouchableOpacity>
                        )
                    ))}
                </ScrollView>

                {/* Precio */}
                <View style={styles.priceCard}>
                    <Text style={styles.priceLabel}>Precio del tramo</Text>
                    <Text style={styles.priceValue}>S/ {precio.toFixed(2)}</Text>
                    <Text style={styles.priceDetail}>
                        {ruta.paraderos[origenIdx].nombre} → {ruta.paraderos[destinoIdx]?.nombre}
                    </Text>
                </View>

                {/* Botones de cobro */}
                <View style={styles.cobroBtns}>
                    <TouchableOpacity style={[styles.cobroBtn, styles.efectivoBtn]} onPress={() => handleCobro('efectivo')} activeOpacity={0.8}>
                        <MaterialCommunityIcons name="cash" size={28} color="#FFF" />
                        <Text style={styles.cobroBtnText}>Efectivo</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.cobroBtn, styles.virtualBtn]} onPress={() => handleCobro('virtual')} activeOpacity={0.8}>
                        <MaterialCommunityIcons name="cellphone" size={28} color="#FFF" />
                        <Text style={styles.cobroBtnText}>Virtual</Text>
                        <Text style={styles.cobroBtnSub}>Lukitas</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* FAB volver a modo conductor */}
            <TouchableOpacity style={styles.fab} onPress={() => router.back()} activeOpacity={0.8}>
                <MaterialCommunityIcons name="steering" size={28} color="#FFF" />
            </TouchableOpacity>

            {/* Success toast */}
            {showSuccess && lastCobro && (
                <View style={styles.successToast}>
                    <MaterialCommunityIcons name="check-circle" size={24} color={Colors.success} />
                    <View>
                        <Text style={styles.successText}>¡Cobro registrado!</Text>
                        <Text style={{ ...Typography.caption, color: Colors.success, opacity: 0.8 }}>
                            S/ {lastCobro.monto.toFixed(2)} — {lastCobro.tipo === 'efectivo' ? '💵 Efectivo' : '📱 Lukitas'}
                        </Text>
                    </View>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background },
    header: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        paddingTop: 60, paddingHorizontal: 20, paddingBottom: 16,
        borderBottomWidth: 1, borderBottomColor: Colors.dark.surfaceMedium,
    },
    headerTitle: { ...Typography.heading3, color: Colors.dark.text, flex: 1 },
    activeBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 6,
        backgroundColor: Colors.success + '20', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 12,
    },
    activeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.success },
    activeText: { ...Typography.caption, color: Colors.success },
    scrollContent: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 120 },
    sectionTitle: { ...Typography.heading3, color: Colors.dark.text, marginBottom: 12 },
    label: { ...Typography.caption, color: Colors.dark.textSecondary, marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 },
    chipScroll: { marginBottom: 16 },
    chip: {
        backgroundColor: Colors.dark.surface, paddingHorizontal: 16, paddingVertical: 10,
        borderRadius: 20, marginRight: 8, borderWidth: 1, borderColor: Colors.dark.surfaceMedium,
    },
    chipSelected: { backgroundColor: Colors.primary, borderColor: Colors.primary },
    chipText: { ...Typography.bodySmall, color: Colors.dark.text },
    chipTextSelected: { color: '#FFF', fontWeight: '600' },
    priceCard: {
        backgroundColor: Colors.dark.surface, borderRadius: 20, padding: 24,
        alignItems: 'center', marginBottom: 24, borderWidth: 1, borderColor: Colors.primary + '30',
    },
    priceLabel: { ...Typography.caption, color: Colors.dark.textSecondary, marginBottom: 4 },
    priceValue: { ...Typography.metric, color: Colors.primary, fontSize: 40 },
    priceDetail: { ...Typography.bodySmall, color: Colors.dark.textSecondary, marginTop: 4 },
    cobroBtns: { flexDirection: 'row', gap: 12 },
    cobroBtn: {
        flex: 1, paddingVertical: 24, borderRadius: 20, alignItems: 'center', gap: 8,
    },
    efectivoBtn: { backgroundColor: Colors.success },
    virtualBtn: { backgroundColor: '#8B5CF6' },
    cobroBtnText: { ...Typography.heading3, color: '#FFF' },
    cobroBtnSub: { ...Typography.caption, color: 'rgba(255,255,255,0.7)' },
    fab: {
        position: 'absolute', right: 20, bottom: 30,
        width: 60, height: 60, borderRadius: 30, backgroundColor: Colors.primary,
        justifyContent: 'center', alignItems: 'center',
        shadowColor: Colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
    },
    successToast: {
        position: 'absolute', top: 120, left: 20, right: 20,
        flexDirection: 'row', alignItems: 'center', gap: 10,
        backgroundColor: Colors.success + '20', borderRadius: 14, padding: 16,
        borderWidth: 1, borderColor: Colors.success + '40',
    },
    successText: { ...Typography.body, color: Colors.success, fontWeight: '600' },
});
