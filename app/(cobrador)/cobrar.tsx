import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { rutas } from '../../data/mock/rutas';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function CobrarScreen() {
    const ruta = rutas[0];
    const [origenIdx, setOrigenIdx] = useState(0);
    const [destinoIdx, setDestinoIdx] = useState(1);
    const [showSuccess, setShowSuccess] = useState(false);
    const [lastCobro, setLastCobro] = useState<{ tipo: string, monto: number } | null>(null);

    const precio = ruta.preciosPorTramo.slice(origenIdx, destinoIdx).reduce((a, b) => a + b, 0);

    const handleCobro = (tipo: 'efectivo' | 'virtual') => {
        if (tipo === 'efectivo') {
            // Efectivo: cobro directo, sin QR
            Alert.alert(
                '💵 Cobro Efectivo',
                `Cobrar S/ ${precio.toFixed(2)} en efectivo\n${ruta.paraderos[origenIdx].nombre} → ${ruta.paraderos[destinoIdx]?.nombre}`,
                [
                    { text: 'Cancelar', style: 'cancel' },
                    {
                        text: 'Confirmar cobro',
                        onPress: () => {
                            setLastCobro({ tipo: 'efectivo', monto: precio });
                            setShowSuccess(true);
                            setTimeout(() => setShowSuccess(false), 2500);
                        },
                    },
                ]
            );
        } else {
            // Virtual: mostrar QR para que el pasajero escanee
            setLastCobro({ tipo: 'virtual', monto: precio });
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 2500);
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Panel de Cobro</Text>
                <View style={styles.routeBadge}>
                    <View style={[styles.routeColor, { backgroundColor: ruta.colorRuta }]} />
                    <Text style={styles.routeText}>Ruta {ruta.numero} — {ruta.empresaNombre}</Text>
                </View>

                {/* Origen */}
                <Text style={styles.label}>Paradero de origen</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 16 }}>
                    {ruta.paraderos.slice(0, -1).map((p, i) => (
                        <TouchableOpacity
                            key={p.id}
                            style={[styles.chip, origenIdx === i && styles.chipSelected]}
                            onPress={() => { setOrigenIdx(i); if (i >= destinoIdx) setDestinoIdx(i + 1); }}
                        >
                            <Text style={[styles.chipText, origenIdx === i && styles.chipTextSelected]}>{p.nombre}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Destino */}
                <Text style={styles.label}>Paradero de destino</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 24 }}>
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
                    <Text style={styles.priceRoute}>{ruta.paraderos[origenIdx].nombre} → {ruta.paraderos[destinoIdx]?.nombre}</Text>
                </View>

                {/* Botones */}
                <View style={styles.btnRow}>
                    <TouchableOpacity style={[styles.cobroBtn, { backgroundColor: Colors.success }]} onPress={() => handleCobro('efectivo')}>
                        <MaterialCommunityIcons name="cash" size={32} color="#FFF" />
                        <Text style={styles.cobroBtnLabel}>💵 Efectivo</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.cobroBtn, { backgroundColor: '#8B5CF6' }]} onPress={() => handleCobro('virtual')}>
                        <MaterialCommunityIcons name="cellphone" size={32} color="#FFF" />
                        <Text style={styles.cobroBtnLabel}>📱 Lukitas</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>

            {/* Toast éxito */}
            {showSuccess && lastCobro && (
                <View style={styles.successToast}>
                    <MaterialCommunityIcons name="check-circle" size={24} color={Colors.success} />
                    <View>
                        <Text style={styles.successText}>¡Cobro registrado!</Text>
                        <Text style={styles.successDetail}>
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
    scrollContent: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 100 },
    title: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 8 },
    routeBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 10,
        backgroundColor: Colors.dark.surface, borderRadius: 12, padding: 12, marginBottom: 24,
    },
    routeColor: { width: 4, height: 24, borderRadius: 2 },
    routeText: { ...Typography.bodySmall, color: Colors.dark.textSecondary },
    label: { ...Typography.caption, color: Colors.dark.textSecondary, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
    chip: {
        backgroundColor: Colors.dark.surface, paddingHorizontal: 14, paddingVertical: 10,
        borderRadius: 20, marginRight: 8, borderWidth: 1, borderColor: Colors.dark.surfaceMedium,
    },
    chipSelected: { backgroundColor: Colors.primary, borderColor: Colors.primary },
    chipText: { ...Typography.bodySmall, color: Colors.dark.text },
    chipTextSelected: { color: '#FFF', fontWeight: '600' },
    priceCard: {
        backgroundColor: Colors.dark.surface, borderRadius: 24, padding: 28,
        alignItems: 'center', marginBottom: 24, borderWidth: 1, borderColor: Colors.primary + '30',
    },
    priceLabel: { ...Typography.caption, color: Colors.dark.textSecondary },
    priceValue: { ...Typography.metric, color: Colors.primary, fontSize: 48 },
    priceRoute: { ...Typography.bodySmall, color: Colors.dark.textSecondary, marginTop: 4 },
    btnRow: { flexDirection: 'row', gap: 12 },
    cobroBtn: { flex: 1, paddingVertical: 28, borderRadius: 20, alignItems: 'center', gap: 8 },
    cobroBtnLabel: { ...Typography.heading3, color: '#FFF' },
    // Toast
    successToast: {
        position: 'absolute', top: 100, left: 20, right: 20,
        flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: Colors.success + '20', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: Colors.success + '40',
    },
    successText: { ...Typography.body, color: Colors.success, fontWeight: '600' },
    successDetail: { ...Typography.caption, color: Colors.success, opacity: 0.8 },
});
