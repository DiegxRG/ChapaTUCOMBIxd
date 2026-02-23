import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Colors from '../../constants/colors';
import Typography from '../../constants/typography';

export default function ContribuirRutaScreen() {
    const [step, setStep] = useState(0);
    const [empresa, setEmpresa] = useState('');
    const [rutaNum, setRutaNum] = useState('');
    const [paraderos, setParaderos] = useState<string[]>(['']);
    const [submitted, setSubmitted] = useState(false);

    const addParadero = () => setParaderos([...paraderos, '']);
    const updateParadero = (i: number, v: string) => {
        const updated = [...paraderos];
        updated[i] = v;
        setParaderos(updated);
    };

    if (submitted) {
        return (
            <View style={styles.container}>
                <View style={styles.successView}>
                    <MaterialCommunityIcons name="check-circle-outline" size={64} color={Colors.success} />
                    <Text style={styles.successTitle}>¡Ruta enviada!</Text>
                    <Text style={styles.successSub}>Tu descripción fue enviada. Necesitamos 18 coincidencias más para validarla.</Text>
                    <View style={styles.progressCard}>
                        <View style={styles.progressBar}>
                            <View style={[styles.progressFill, { width: '10%' }]} />
                        </View>
                        <Text style={styles.progressText}>2/20 coincidencias</Text>
                    </View>
                    <TouchableOpacity style={styles.button} onPress={() => { setSubmitted(false); setStep(0); setEmpresa(''); setRutaNum(''); setParaderos(['']); }}>
                        <Text style={styles.buttonText}>Describir otra ruta</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.title}>Contribuir Ruta</Text>
                <Text style={styles.subtitle}>Ayuda a la comunidad describiendo rutas que conoces</Text>

                {/* Stepper */}
                <View style={styles.stepper}>
                    {['Empresa', 'Paraderos', 'Confirmar'].map((s, i) => (
                        <View key={i} style={styles.stepItem}>
                            <View style={[styles.stepCircle, step >= i && styles.stepCircleActive]}>
                                <Text style={[styles.stepNum, step >= i && styles.stepNumActive]}>{i + 1}</Text>
                            </View>
                            <Text style={[styles.stepLabel, step >= i && styles.stepLabelActive]}>{s}</Text>
                        </View>
                    ))}
                </View>

                {/* Step 0: Empresa */}
                {step === 0 && (
                    <View style={styles.stepContent}>
                        <Text style={styles.fieldLabel}>Nombre de la empresa</Text>
                        <TextInput style={styles.input} placeholder="Ej: El Veloz del Norte" placeholderTextColor={Colors.dark.textSecondary} value={empresa} onChangeText={setEmpresa} />
                        <Text style={styles.fieldLabel}>Número de ruta</Text>
                        <TextInput style={styles.input} placeholder="Ej: 301" placeholderTextColor={Colors.dark.textSecondary} value={rutaNum} onChangeText={setRutaNum} keyboardType="numeric" />
                        <TouchableOpacity style={[styles.button, (!empresa || !rutaNum) && styles.buttonDisabled]} onPress={() => setStep(1)} disabled={!empresa || !rutaNum}>
                            <Text style={styles.buttonText}>Siguiente</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {/* Step 1: Paraderos */}
                {step === 1 && (
                    <View style={styles.stepContent}>
                        <Text style={styles.fieldLabel}>Paraderos en orden</Text>
                        {paraderos.map((p, i) => (
                            <View key={i} style={styles.paraderoRow}>
                                <View style={styles.paraderoNum}><Text style={styles.paraderoNumText}>{i + 1}</Text></View>
                                <TextInput
                                    style={[styles.input, { flex: 1, marginBottom: 0 }]}
                                    placeholder={`Paradero ${i + 1}`}
                                    placeholderTextColor={Colors.dark.textSecondary}
                                    value={p}
                                    onChangeText={v => updateParadero(i, v)}
                                />
                            </View>
                        ))}
                        <TouchableOpacity style={styles.addBtn} onPress={addParadero}>
                            <MaterialCommunityIcons name="plus" size={20} color={Colors.primary} />
                            <Text style={styles.addBtnText}>Agregar paradero</Text>
                        </TouchableOpacity>
                        <View style={styles.btnRow}>
                            <TouchableOpacity style={styles.backStepBtn} onPress={() => setStep(0)}>
                                <Text style={styles.backStepText}>Atrás</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.button, { flex: 1 }]} onPress={() => setStep(2)}>
                                <Text style={styles.buttonText}>Siguiente</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}

                {/* Step 2: Confirm */}
                {step === 2 && (
                    <View style={styles.stepContent}>
                        <View style={styles.summaryCard}>
                            <Text style={styles.summaryLabel}>Empresa</Text>
                            <Text style={styles.summaryValue}>{empresa}</Text>
                            <Text style={styles.summaryLabel}>Ruta</Text>
                            <Text style={styles.summaryValue}>#{rutaNum}</Text>
                            <Text style={styles.summaryLabel}>Paraderos</Text>
                            {paraderos.filter(Boolean).map((p, i) => (
                                <Text key={i} style={styles.summaryValue}>{i + 1}. {p}</Text>
                            ))}
                        </View>
                        <View style={styles.btnRow}>
                            <TouchableOpacity style={styles.backStepBtn} onPress={() => setStep(1)}>
                                <Text style={styles.backStepText}>Atrás</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.button, { flex: 1, backgroundColor: Colors.success }]} onPress={() => setSubmitted(true)}>
                                <Text style={styles.buttonText}>Enviar ruta</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background },
    scrollContent: { paddingTop: 60, paddingHorizontal: 20, paddingBottom: 100 },
    title: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 4 },
    subtitle: { ...Typography.body, color: Colors.dark.textSecondary, marginBottom: 24 },
    stepper: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 28 },
    stepItem: { alignItems: 'center', gap: 6 },
    stepCircle: {
        width: 36, height: 36, borderRadius: 18, backgroundColor: Colors.dark.surfaceMedium,
        justifyContent: 'center', alignItems: 'center',
    },
    stepCircleActive: { backgroundColor: Colors.primary },
    stepNum: { ...Typography.body, color: Colors.dark.textSecondary, fontWeight: '700' },
    stepNumActive: { color: '#FFF' },
    stepLabel: { ...Typography.caption, color: Colors.dark.textSecondary },
    stepLabelActive: { color: Colors.primary },
    stepContent: { gap: 12 },
    fieldLabel: { ...Typography.caption, color: Colors.dark.textSecondary, textTransform: 'uppercase', letterSpacing: 1 },
    input: {
        backgroundColor: Colors.dark.surface, borderRadius: 14, padding: 16,
        ...Typography.body, color: Colors.dark.text, borderWidth: 1, borderColor: Colors.dark.surfaceMedium, marginBottom: 12,
    },
    button: {
        backgroundColor: Colors.primary, paddingVertical: 16, borderRadius: 14, alignItems: 'center',
    },
    buttonDisabled: { backgroundColor: Colors.dark.surfaceMedium },
    buttonText: { ...Typography.heading3, color: '#FFF' },
    paraderoRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
    paraderoNum: {
        width: 30, height: 30, borderRadius: 15, backgroundColor: Colors.primary + '20',
        justifyContent: 'center', alignItems: 'center',
    },
    paraderoNumText: { ...Typography.caption, color: Colors.primary, fontWeight: '700' },
    addBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
        paddingVertical: 12, borderRadius: 12, borderWidth: 1, borderColor: Colors.primary + '40', marginBottom: 12,
    },
    addBtnText: { ...Typography.body, color: Colors.primary },
    btnRow: { flexDirection: 'row', gap: 12 },
    backStepBtn: { paddingVertical: 16, paddingHorizontal: 24, borderRadius: 14, borderWidth: 1, borderColor: Colors.dark.surfaceMedium },
    backStepText: { ...Typography.body, color: Colors.dark.textSecondary },
    summaryCard: { backgroundColor: Colors.dark.surface, borderRadius: 16, padding: 20, marginBottom: 16, gap: 4 },
    summaryLabel: { ...Typography.caption, color: Colors.dark.textSecondary, marginTop: 8 },
    summaryValue: { ...Typography.body, color: Colors.dark.text },
    // Success
    successView: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32 },
    successTitle: { ...Typography.heading1, color: Colors.dark.text, marginTop: 16 },
    successSub: { ...Typography.body, color: Colors.dark.textSecondary, textAlign: 'center', marginVertical: 16 },
    progressCard: { width: '100%', marginBottom: 24 },
    progressBar: { height: 8, borderRadius: 4, backgroundColor: Colors.dark.surfaceMedium, marginBottom: 8 },
    progressFill: { height: 8, borderRadius: 4, backgroundColor: Colors.primary },
    progressText: { ...Typography.caption, color: Colors.dark.textSecondary, textAlign: 'center' },
});
