import React, { useState, useEffect } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Dimensions, Alert,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';
import { historialCobros } from '../../data/mock/historial';

const { width } = Dimensions.get('window');

export default function DashboardChofer() {
    const router = useRouter();
    const { user } = useAuth();
    const [showCodeModal, setShowCodeModal] = useState(false);
    const [showProModal, setShowProModal] = useState(false);
    const [sessionCode, setSessionCode] = useState('');
    const [animatedValues, setAnimatedValues] = useState({ pasajeros: 0, efectivo: 0, virtual: 0, total: 0 });

    // Mock metrics
    const metrics = { pasajeros: 47, efectivo: 82, virtual: 56, total: 138 };

    useEffect(() => {
        // Count-up animation
        const duration = 1500;
        const steps = 30;
        const interval = duration / steps;
        let step = 0;
        const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            setAnimatedValues({
                pasajeros: Math.round(metrics.pasajeros * progress),
                efectivo: Math.round(metrics.efectivo * progress),
                virtual: Math.round(metrics.virtual * progress),
                total: Math.round(metrics.total * progress),
            });
            if (step >= steps) clearInterval(timer);
        }, interval);
        return () => clearInterval(timer);
    }, []);

    const generateCode = () => {
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        setSessionCode(code);
        setShowCodeModal(true);
    };

    const greeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Buenos días';
        if (hour < 18) return 'Buenas tardes';
        return 'Buenas noches';
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>{greeting()}, {user?.nombre?.split(' ')[0]} 👋</Text>
                        <View style={styles.routeBadge}>
                            <View style={styles.activeDot} />
                            <Text style={styles.routeText}>Ruta {user?.numeroRuta || '301'} — {user?.empresa || 'El Veloz del Norte'}</Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.notifBtn} onPress={() => Alert.alert('🔔 Notificaciones', 'No tienes notificaciones pendientes.\n\nPróximamente recibirás alertas de tráfico en tiempo real.')}>
                        <MaterialCommunityIcons name="bell-outline" size={24} color={Colors.dark.text} />
                    </TouchableOpacity>
                </View>

                {/* Código de sesión */}
                <TouchableOpacity style={styles.codeCard} onPress={generateCode} activeOpacity={0.8}>
                    <MaterialCommunityIcons name="qrcode" size={28} color={Colors.primary} />
                    <View style={{ flex: 1 }}>
                        <Text style={styles.codeCardTitle}>Código para cobrador</Text>
                        <Text style={styles.codeCardSub}>Genera un código para vincular a tu cobrador</Text>
                    </View>
                    <MaterialCommunityIcons name="chevron-right" size={24} color={Colors.dark.textSecondary} />
                </TouchableOpacity>

                {/* Métricas */}
                <Text style={styles.sectionTitle}>Métricas del día</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.metricsRow}>
                    <MetricCard icon="account-group" label="Pasajeros" value={animatedValues.pasajeros.toString()} color="#3B82F6" />
                    <MetricCard icon="cash" label="Efectivo" value={`S/ ${animatedValues.efectivo}`} color={Colors.success} />
                    <MetricCard icon="cellphone" label="Virtual" value={`S/ ${animatedValues.virtual}`} color="#8B5CF6" />
                    <MetricCard icon="chart-line" label="Total" value={`S/ ${animatedValues.total}`} color={Colors.primary} />
                </ScrollView>

                {/* Gráfico simple de pasajeros por hora */}
                <Text style={styles.sectionTitle}>Pasajeros por hora</Text>
                <View style={styles.chartCard}>
                    <View style={styles.chartContainer}>
                        {[5, 12, 8, 15, 20, 18, 10, 7, 3].map((val, idx) => (
                            <View key={idx} style={styles.barContainer}>
                                <View style={[styles.bar, { height: (val / 20) * 80, backgroundColor: Colors.primary }]} />
                                <Text style={styles.barLabel}>{6 + idx}h</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Últimos cobros */}
                <Text style={styles.sectionTitle}>Últimos cobros</Text>
                {historialCobros.slice(0, 5).map(cobro => (
                    <View key={cobro.id} style={styles.cobroItem}>
                        <View style={[styles.cobroIcon, { backgroundColor: cobro.metodo === 'efectivo' ? Colors.success + '20' : '#8B5CF620' }]}>
                            <MaterialCommunityIcons
                                name={cobro.metodo === 'efectivo' ? 'cash' : 'cellphone'}
                                size={20}
                                color={cobro.metodo === 'efectivo' ? Colors.success : '#8B5CF6'}
                            />
                        </View>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.cobroText}>{cobro.origen} → {cobro.destino}</Text>
                            <Text style={styles.cobroTime}>{cobro.hora} • {cobro.metodo}</Text>
                        </View>
                        <Text style={styles.cobroMonto}>S/ {cobro.monto.toFixed(2)}</Text>
                    </View>
                ))}

                {/* Banner PRO */}
                <TouchableOpacity style={styles.proBanner} activeOpacity={0.8} onPress={() => setShowProModal(true)}>
                    <View style={styles.proBannerContent}>
                        <MaterialCommunityIcons name="robot-outline" size={32} color={Colors.primary} />
                        <View style={{ flex: 1 }}>
                            <Text style={styles.proBannerTitle}>✨ Activa la IA PRO</Text>
                            <Text style={styles.proBannerDesc}>Sabe todo antes de que pase. Alertas de tráfico, buses cercanos y más.</Text>
                        </View>
                    </View>
                    <View style={styles.proBannerBtn}>
                        <Text style={styles.proBannerBtnText}>Ver demo PRO</Text>
                    </View>
                </TouchableOpacity>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* FAB Modo Cobrador */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => router.push('/(chofer)/cobrador-mode')}
                activeOpacity={0.8}
            >
                <MaterialCommunityIcons name="ticket-outline" size={28} color="#FFF" />
            </TouchableOpacity>

            {/* Modal código de sesión */}
            <Modal visible={showCodeModal} transparent animationType="fade" onRequestClose={() => setShowCodeModal(false)}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Código de sesión</Text>
                        <Text style={styles.modalSub}>Comparte este código con tu cobrador</Text>
                        <View style={styles.codeDisplay}>
                            {sessionCode.split('').map((digit, i) => (
                                <View key={i} style={styles.codeDigit}>
                                    <Text style={styles.codeDigitText}>{digit}</Text>
                                </View>
                            ))}
                        </View>
                        <Text style={styles.codeExpiry}>⏱ Expira en 12 horas</Text>
                        <TouchableOpacity style={styles.modalButton} onPress={() => setShowCodeModal(false)}>
                            <Text style={styles.modalButtonText}>Cerrar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Modal PRO Demo */}
            <Modal visible={showProModal} transparent animationType="slide" onRequestClose={() => setShowProModal(false)}>
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { padding: 24 }]}>
                        <Text style={styles.modalTitle}>✨ IA PRO Demo</Text>
                        <Text style={styles.modalSub}>Funciones inteligentes para tu ruta</Text>

                        {[
                            { icon: 'traffic-light', color: '#EF4444', title: '🚦 Tráfico en Av. Arequipa', desc: 'Congestión alta — +12 min de retraso' },
                            { icon: 'bus-clock', color: '#3B82F6', title: '🚌 Bus #302 a 800m', desc: 'Velocidad: 25 km/h — llega en 2 min' },
                            { icon: 'account-group', color: '#8B5CF6', title: '👥 12 esperando en Av. Brasil', desc: 'Paradero con alta demanda ahora' },
                            { icon: 'chart-timeline-variant', color: Colors.success, title: '📊 Predicción', desc: 'Hora pico termina en 45 min — baja demanda después' },
                            { icon: 'map-marker-radius', color: Colors.primary, title: '📍 Ruta óptima', desc: 'Desvío por Jr. Cusco ahorra 8 min hoy' },
                        ].map((item, i) => (
                            <View key={i} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12 }}>
                                <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: item.color + '20', justifyContent: 'center', alignItems: 'center' }}>
                                    <MaterialCommunityIcons name={item.icon as any} size={20} color={item.color} />
                                </View>
                                <View style={{ flex: 1 }}>
                                    <Text style={{ ...Typography.bodySmall, color: Colors.dark.text, fontWeight: '600' }}>{item.title}</Text>
                                    <Text style={{ ...Typography.caption, color: Colors.dark.textSecondary }}>{item.desc}</Text>
                                </View>
                            </View>
                        ))}

                        <TouchableOpacity style={[styles.modalButton, { marginTop: 24, width: '100%', alignItems: 'center' }]} onPress={() => setShowProModal(false)}>
                            <Text style={styles.modalButtonText}>Cerrar demo</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

function MetricCard({ icon, label, value, color }: { icon: string; label: string; value: string; color: string }) {
    return (
        <View style={[metricStyles.card, { borderLeftColor: color }]}>
            <MaterialCommunityIcons name={icon as any} size={22} color={color} />
            <Text style={metricStyles.value}>{value}</Text>
            <Text style={metricStyles.label}>{label}</Text>
        </View>
    );
}

const metricStyles = StyleSheet.create({
    card: {
        backgroundColor: Colors.dark.surface,
        borderRadius: 16,
        padding: 16,
        width: 130,
        marginRight: 12,
        borderLeftWidth: 3,
    },
    value: {
        ...Typography.metric,
        color: Colors.dark.text,
        fontSize: 24,
        marginTop: 8,
    },
    label: {
        ...Typography.caption,
        color: Colors.dark.textSecondary,
        marginTop: 2,
    },
});

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark.background,
    },
    scrollContent: {
        paddingTop: 60,
        paddingHorizontal: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    greeting: {
        ...Typography.heading2,
        color: Colors.dark.text,
        marginBottom: 6,
    },
    routeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    activeDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.success,
    },
    routeText: {
        ...Typography.bodySmall,
        color: Colors.dark.textSecondary,
    },
    notifBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.dark.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    codeCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.dark.surface,
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        gap: 14,
        borderWidth: 1,
        borderColor: Colors.dark.surfaceMedium,
    },
    codeCardTitle: {
        ...Typography.body,
        color: Colors.dark.text,
        fontWeight: '600',
    },
    codeCardSub: {
        ...Typography.caption,
        color: Colors.dark.textSecondary,
    },
    sectionTitle: {
        ...Typography.heading3,
        color: Colors.dark.text,
        marginBottom: 12,
    },
    metricsRow: {
        paddingBottom: 24,
    },
    chartCard: {
        backgroundColor: Colors.dark.surface,
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
    },
    chartContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 100,
    },
    barContainer: {
        alignItems: 'center',
        flex: 1,
    },
    bar: {
        width: 20,
        borderRadius: 4,
        minHeight: 4,
    },
    barLabel: {
        ...Typography.caption,
        color: Colors.dark.textSecondary,
        marginTop: 4,
        fontSize: 10,
    },
    cobroItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.dark.surface,
        borderRadius: 12,
        padding: 14,
        marginBottom: 8,
        gap: 12,
    },
    cobroIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    cobroText: {
        ...Typography.bodySmall,
        color: Colors.dark.text,
    },
    cobroTime: {
        ...Typography.caption,
        color: Colors.dark.textSecondary,
    },
    cobroMonto: {
        ...Typography.body,
        color: Colors.primary,
        fontWeight: '700',
    },
    proBanner: {
        backgroundColor: Colors.dark.surface,
        borderRadius: 20,
        padding: 20,
        marginTop: 12,
        borderWidth: 1,
        borderColor: Colors.primary + '40',
    },
    proBannerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        marginBottom: 14,
    },
    proBannerTitle: {
        ...Typography.heading3,
        color: Colors.dark.text,
    },
    proBannerDesc: {
        ...Typography.bodySmall,
        color: Colors.dark.textSecondary,
        marginTop: 2,
    },
    proBannerBtn: {
        backgroundColor: Colors.primary,
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    proBannerBtnText: {
        ...Typography.body,
        color: '#FFF',
        fontWeight: '600',
    },
    fab: {
        position: 'absolute',
        right: 20,
        bottom: 80,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    // Modal styles
    modalOverlay: {
        flex: 1,
        backgroundColor: Colors.overlay,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 32,
    },
    modalContent: {
        backgroundColor: Colors.dark.surface,
        borderRadius: 24,
        padding: 32,
        width: '100%',
        alignItems: 'center',
    },
    modalTitle: {
        ...Typography.heading2,
        color: Colors.dark.text,
        marginBottom: 4,
    },
    modalSub: {
        ...Typography.bodySmall,
        color: Colors.dark.textSecondary,
        marginBottom: 24,
    },
    codeDisplay: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 16,
    },
    codeDigit: {
        width: 48,
        height: 60,
        borderRadius: 12,
        backgroundColor: Colors.dark.surfaceMedium,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.primary,
    },
    codeDigitText: {
        fontSize: 28,
        fontWeight: '700',
        color: Colors.primary,
    },
    codeExpiry: {
        ...Typography.caption,
        color: Colors.dark.textSecondary,
        marginBottom: 20,
    },
    modalButton: {
        backgroundColor: Colors.primary,
        paddingVertical: 14,
        paddingHorizontal: 40,
        borderRadius: 12,
    },
    modalButtonText: {
        ...Typography.body,
        color: '#FFF',
        fontWeight: '600',
    },
});
