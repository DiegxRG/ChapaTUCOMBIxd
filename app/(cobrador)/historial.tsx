import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { historialCobros } from '../../data/mock/historial';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function HistorialScreen() {
    const totalEfectivo = historialCobros.filter(c => c.metodo === 'efectivo').reduce((a, b) => a + b.monto, 0);
    const totalVirtual = historialCobros.filter(c => c.metodo === 'virtual').reduce((a, b) => a + b.monto, 0);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Historial de Cobros</Text>
            <Text style={styles.subtitle}>Hoy</Text>

            {/* Resumen */}
            <View style={styles.summaryRow}>
                <View style={[styles.summaryCard, { borderLeftColor: Colors.success }]}>
                    <Text style={styles.summaryLabel}>Efectivo</Text>
                    <Text style={styles.summaryValue}>S/ {totalEfectivo.toFixed(2)}</Text>
                </View>
                <View style={[styles.summaryCard, { borderLeftColor: '#8B5CF6' }]}>
                    <Text style={styles.summaryLabel}>Virtual</Text>
                    <Text style={styles.summaryValue}>S/ {totalVirtual.toFixed(2)}</Text>
                </View>
                <View style={[styles.summaryCard, { borderLeftColor: Colors.primary }]}>
                    <Text style={styles.summaryLabel}>Total</Text>
                    <Text style={styles.summaryValue}>S/ {(totalEfectivo + totalVirtual).toFixed(2)}</Text>
                </View>
            </View>

            <FlatList
                data={historialCobros}
                keyExtractor={item => item.id}
                contentContainerStyle={{ paddingBottom: 100 }}
                renderItem={({ item }) => (
                    <View style={styles.cobroItem}>
                        <View style={[styles.cobroIcon, { backgroundColor: item.metodo === 'efectivo' ? Colors.success + '20' : '#8B5CF620' }]}>
                            <MaterialCommunityIcons
                                name={item.metodo === 'efectivo' ? 'cash' : 'cellphone'}
                                size={18}
                                color={item.metodo === 'efectivo' ? Colors.success : '#8B5CF6'}
                            />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.cobroText}>{item.origen} → {item.destino}</Text>
                            <Text style={styles.cobroTime}>{item.hora} • Ruta {item.rutaNumero}{item.pasajero ? ` • ${item.pasajero}` : ''}</Text>
                        </View>
                        <Text style={styles.cobroMonto}>S/ {item.monto.toFixed(2)}</Text>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background, paddingTop: 60, paddingHorizontal: 20 },
    title: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 4 },
    subtitle: { ...Typography.body, color: Colors.dark.textSecondary, marginBottom: 16 },
    summaryRow: { flexDirection: 'row', gap: 8, marginBottom: 20 },
    summaryCard: {
        flex: 1, backgroundColor: Colors.dark.surface, borderRadius: 14, padding: 12,
        borderLeftWidth: 3,
    },
    summaryLabel: { ...Typography.caption, color: Colors.dark.textSecondary },
    summaryValue: { ...Typography.heading3, color: Colors.dark.text, fontSize: 16 },
    cobroItem: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: Colors.dark.surface, borderRadius: 12, padding: 14, marginBottom: 8,
    },
    cobroIcon: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
    cobroText: { ...Typography.bodySmall, color: Colors.dark.text },
    cobroTime: { ...Typography.caption, color: Colors.dark.textSecondary },
    cobroMonto: { ...Typography.body, color: Colors.primary, fontWeight: '700' },
});
