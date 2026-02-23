import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ticketsMock } from '../../data/mock/historial';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

function getTicketStatus(ticket: any): { label: string; color: string; bgColor: string; strikethrough: boolean } {
    const now = new Date();
    const ticketDate = new Date(ticket.fecha);
    const daysDiff = Math.floor((now.getTime() - ticketDate.getTime()) / (1000 * 60 * 60 * 24));

    if (ticket.validado) {
        // Llegó a destino — tachado
        return { label: '✅ Llegó a destino', color: Colors.dark.textSecondary, bgColor: Colors.dark.surfaceMedium, strikethrough: true };
    }
    if (daysDiff >= 3) {
        // Expirado — tachado, borrado visual
        return { label: '⛔ Expirado', color: Colors.error, bgColor: Colors.error + '15', strikethrough: true };
    }
    // Vigente
    const hoursLeft = 72 - (daysDiff * 24);
    return { label: `🟢 Vigente (${hoursLeft}h)`, color: Colors.success, bgColor: Colors.success + '20', strikethrough: false };
}

export default function TicketScreen() {
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Mis Tickets</Text>
                <Text style={styles.subtitle}>Los tickets expiran después de 3 días y se tachan al llegar a destino</Text>

                {ticketsMock.map(ticket => {
                    const status = getTicketStatus(ticket);
                    return (
                        <View key={ticket.id} style={[styles.ticketCard, status.strikethrough && styles.ticketExpired]}>
                            <View style={styles.ticketHeader}>
                                <View>
                                    <Text style={[styles.empresa, status.strikethrough && styles.textStrike]}>{ticket.empresa}</Text>
                                    <Text style={styles.ruta}>Ruta {ticket.rutaNumero}</Text>
                                </View>
                                <View style={[styles.statusBadge, { backgroundColor: status.bgColor }]}>
                                    <Text style={[styles.statusText, { color: status.color }]}>
                                        {status.label}
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.ticketRoute}>
                                <MaterialCommunityIcons name="map-marker" size={16} color={Colors.success} />
                                <Text style={[styles.routeText, status.strikethrough && styles.textStrike]}>{ticket.origen}</Text>
                                <MaterialCommunityIcons name="arrow-right" size={16} color={Colors.dark.textSecondary} />
                                <MaterialCommunityIcons name="map-marker" size={16} color={Colors.error} />
                                <Text style={[styles.routeText, status.strikethrough && styles.textStrike]}>{ticket.destino}</Text>
                            </View>

                            {/* QR - solo visible si vigente */}
                            {!status.strikethrough ? (
                                <View style={styles.qrContainer}>
                                    <MaterialCommunityIcons name="qrcode" size={100} color={Colors.primary} />
                                    <Text style={styles.qrCode}>{ticket.qrData}</Text>
                                    <Text style={styles.qrHint}>Muestra este QR al cobrador para validar</Text>
                                </View>
                            ) : (
                                <View style={styles.qrExpired}>
                                    <MaterialCommunityIcons name="qrcode" size={60} color={Colors.dark.textSecondary + '40'} />
                                    <Text style={styles.qrExpiredText}>{status.label}</Text>
                                </View>
                            )}

                            <View style={styles.ticketFooter}>
                                <Text style={styles.ticketDetail}>{ticket.fecha} • {ticket.hora}</Text>
                                <Text style={[styles.ticketPrice, status.strikethrough && { color: Colors.dark.textSecondary }]}>
                                    S/ {ticket.monto.toFixed(2)}
                                </Text>
                            </View>
                        </View>
                    );
                })}
                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background },
    scrollContent: { paddingTop: 60, paddingHorizontal: 20 },
    title: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 4 },
    subtitle: { ...Typography.caption, color: Colors.dark.textSecondary, marginBottom: 20 },
    ticketCard: {
        backgroundColor: Colors.dark.surface, borderRadius: 20, padding: 20, marginBottom: 16,
        borderWidth: 1, borderColor: Colors.dark.surfaceMedium,
    },
    ticketExpired: { opacity: 0.6 },
    ticketHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
    empresa: { ...Typography.heading3, color: Colors.dark.text },
    ruta: { ...Typography.caption, color: Colors.dark.textSecondary },
    statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
    statusText: { ...Typography.caption, fontWeight: '600', fontSize: 11 },
    ticketRoute: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 16 },
    routeText: { ...Typography.bodySmall, color: Colors.dark.text },
    textStrike: { textDecorationLine: 'line-through', color: Colors.dark.textSecondary },
    qrContainer: {
        alignItems: 'center', backgroundColor: '#FFF', borderRadius: 14, padding: 16, marginBottom: 12,
    },
    qrCode: { ...Typography.caption, color: '#666', marginTop: 8, fontSize: 10 },
    qrHint: { ...Typography.caption, color: '#999', marginTop: 4 },
    qrExpired: { alignItems: 'center', padding: 16, marginBottom: 12 },
    qrExpiredText: { ...Typography.caption, color: Colors.dark.textSecondary, marginTop: 8 },
    ticketFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    ticketDetail: { ...Typography.caption, color: Colors.dark.textSecondary },
    ticketPrice: { ...Typography.heading3, color: Colors.primary },
});
