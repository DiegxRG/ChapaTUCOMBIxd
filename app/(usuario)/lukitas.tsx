import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useLukitas } from '../../context/LukitasContext';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function LukitasScreen() {
    const { saldo, transacciones, recargar } = useLukitas();
    const [showRecarga, setShowRecarga] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleRecarga = async (monto: number) => {
        setShowRecarga(false);
        await recargar(monto);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
    };

    const formatDate = (iso: string) => {
        const diff = Date.now() - new Date(iso).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 60) return `Hace ${mins} min`;
        const hours = Math.floor(mins / 60);
        if (hours < 24) return `Hace ${hours}h`;
        return `Hace ${Math.floor(hours / 24)} días`;
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Lukitas 💰</Text>

                {/* Saldo */}
                <View style={styles.saldoCard}>
                    <Text style={styles.saldoLabel}>Tu saldo</Text>
                    <Text style={styles.saldoValue}>{saldo.toFixed(2)}</Text>
                    <Text style={styles.saldoUnit}>Lukitas</Text>
                    <TouchableOpacity style={styles.recargaBtn} onPress={() => setShowRecarga(true)}>
                        <MaterialCommunityIcons name="plus" size={20} color="#FFF" />
                        <Text style={styles.recargaBtnText}>Recargar</Text>
                    </TouchableOpacity>
                </View>

                {/* Historial */}
                <Text style={styles.sectionTitle}>Movimientos</Text>
                {transacciones.map(tx => (
                    <View key={tx.id} style={styles.txItem}>
                        <View style={[styles.txIcon, {
                            backgroundColor: tx.tipo === 'recarga' ? Colors.success + '20' : tx.tipo === 'pago' ? Colors.error + '20' : Colors.primary + '20',
                        }]}>
                            <MaterialCommunityIcons
                                name={tx.tipo === 'recarga' ? 'arrow-down' : tx.tipo === 'pago' ? 'arrow-up' : 'gift'}
                                size={18}
                                color={tx.tipo === 'recarga' ? Colors.success : tx.tipo === 'pago' ? Colors.error : Colors.primary}
                            />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.txDesc}>{tx.descripcion}</Text>
                            <Text style={styles.txDate}>{formatDate(tx.fecha)}</Text>
                        </View>
                        <Text style={[styles.txMonto, {
                            color: tx.monto >= 0 ? Colors.success : Colors.error,
                        }]}>
                            {tx.monto >= 0 ? '+' : ''}{tx.monto.toFixed(2)}
                        </Text>
                    </View>
                ))}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Modal recarga */}
            <Modal visible={showRecarga} transparent animationType="slide" onRequestClose={() => setShowRecarga(false)}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Recargar Lukitas</Text>
                        <Text style={styles.modalSub}>Selecciona el monto a recargar</Text>
                        <View style={styles.recargaOptions}>
                            {[10, 20, 50].map(monto => (
                                <TouchableOpacity key={monto} style={styles.recargaOption} onPress={() => handleRecarga(monto)}>
                                    <MaterialCommunityIcons name="cash-multiple" size={24} color={Colors.primary} />
                                    <Text style={styles.recargaMonto}>+{monto}</Text>
                                    <Text style={styles.recargaLabel}>Lukitas</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        <TouchableOpacity onPress={() => setShowRecarga(false)} style={{ marginTop: 16 }}>
                            <Text style={styles.cancelText}>Cancelar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {showSuccess && (
                <View style={styles.successToast}>
                    <MaterialCommunityIcons name="check-circle" size={24} color={Colors.success} />
                    <Text style={styles.successText}>¡Recarga exitosa! 🎉</Text>
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background },
    scrollContent: { paddingTop: 60, paddingHorizontal: 20 },
    title: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 20 },
    saldoCard: {
        backgroundColor: Colors.dark.surface, borderRadius: 24, padding: 28, alignItems: 'center',
        marginBottom: 24, borderWidth: 1, borderColor: Colors.primary + '30',
    },
    saldoLabel: { ...Typography.caption, color: Colors.dark.textSecondary },
    saldoValue: { ...Typography.metric, color: Colors.primary, fontSize: 52, marginVertical: 4 },
    saldoUnit: { ...Typography.body, color: Colors.dark.textSecondary, marginBottom: 16 },
    recargaBtn: {
        flexDirection: 'row', alignItems: 'center', gap: 6,
        backgroundColor: Colors.primary, paddingVertical: 12, paddingHorizontal: 24, borderRadius: 14,
    },
    recargaBtnText: { ...Typography.body, color: '#FFF', fontWeight: '600' },
    sectionTitle: { ...Typography.heading3, color: Colors.dark.text, marginBottom: 12 },
    txItem: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: Colors.dark.surface, borderRadius: 12, padding: 14, marginBottom: 8,
    },
    txIcon: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
    txDesc: { ...Typography.bodySmall, color: Colors.dark.text },
    txDate: { ...Typography.caption, color: Colors.dark.textSecondary },
    txMonto: { ...Typography.body, fontWeight: '700' },
    // Modal
    modalOverlay: { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
    modalContent: {
        backgroundColor: Colors.dark.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24,
        padding: 32, alignItems: 'center',
    },
    modalTitle: { ...Typography.heading2, color: Colors.dark.text, marginBottom: 4 },
    modalSub: { ...Typography.body, color: Colors.dark.textSecondary, marginBottom: 24 },
    recargaOptions: { flexDirection: 'row', gap: 12 },
    recargaOption: {
        backgroundColor: Colors.dark.background, borderRadius: 16, padding: 20, alignItems: 'center',
        borderWidth: 1, borderColor: Colors.primary + '30', width: 100,
    },
    recargaMonto: { ...Typography.heading2, color: Colors.primary, marginTop: 8 },
    recargaLabel: { ...Typography.caption, color: Colors.dark.textSecondary },
    cancelText: { ...Typography.body, color: Colors.dark.textSecondary },
    successToast: {
        position: 'absolute', top: 100, left: 20, right: 20,
        flexDirection: 'row', alignItems: 'center', gap: 10,
        backgroundColor: Colors.success + '20', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: Colors.success + '40',
    },
    successText: { ...Typography.body, color: Colors.success, fontWeight: '600' },
});
