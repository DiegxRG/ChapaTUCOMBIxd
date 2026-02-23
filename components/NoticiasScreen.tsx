import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, TextInput } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { noticias, Post } from '../data/mock/noticias';
import Colors from '../constants/colors';
import Typography from '../constants/typography';

export default function NoticiasScreen() {
    const [posts, setPosts] = useState<Post[]>(noticias);
    const [showComposer, setShowComposer] = useState(false);
    const [newText, setNewText] = useState('');

    const handlePublish = () => {
        if (!newText.trim()) return;
        const newPost: Post = {
            id: `post-new-${Date.now()}`,
            usuario: 'Tú',
            rol: 'usuario',
            texto: newText,
            tipo: 'general',
            reacciones: { like: 0, alerta: 0, peligro: 0, info: 0 },
            comentarios: 0,
            fecha: new Date().toISOString(),
        };
        setPosts([newPost, ...posts]);
        setNewText('');
        setShowComposer(false);
    };

    const formatDate = (iso: string) => {
        const diff = Date.now() - new Date(iso).getTime();
        const mins = Math.floor(diff / 60000);
        if (mins < 60) return `Hace ${mins} min`;
        const hrs = Math.floor(mins / 60);
        if (hrs < 24) return `Hace ${hrs}h`;
        return `Hace ${Math.floor(hrs / 24)}d`;
    };

    const tipoColor = (tipo: string) => {
        switch (tipo) {
            case 'incidente': return Colors.error;
            case 'alerta': return Colors.warning;
            case 'informacion': return Colors.info;
            default: return Colors.dark.textSecondary;
        }
    };

    const rolBadge = (rol: string) => {
        switch (rol) {
            case 'chofer': return { icon: 'steering', color: '#3B82F6' };
            case 'cobrador': return { icon: 'ticket-outline', color: '#8B5CF6' };
            default: return { icon: 'account-outline', color: Colors.dark.textSecondary };
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Noticias</Text>

            <FlatList
                data={posts}
                keyExtractor={item => item.id}
                contentContainerStyle={{ paddingBottom: 100 }}
                renderItem={({ item }) => {
                    const badge = rolBadge(item.rol);
                    return (
                        <View style={styles.postCard}>
                            {/* Header */}
                            <View style={styles.postHeader}>
                                <View style={styles.postAvatar}>
                                    <Text style={styles.avatarText}>{item.usuario[0]}</Text>
                                </View>
                                <View style={{ flex: 1 }}>
                                    <View style={styles.nameRow}>
                                        <Text style={styles.postUser}>{item.usuario}</Text>
                                        <View style={[styles.rolChip, { backgroundColor: badge.color + '20' }]}>
                                            <MaterialCommunityIcons name={badge.icon as any} size={10} color={badge.color} />
                                            <Text style={[styles.rolChipText, { color: badge.color }]}>{item.rol}</Text>
                                        </View>
                                    </View>
                                    <Text style={styles.postDate}>{formatDate(item.fecha)}</Text>
                                </View>
                                <View style={[styles.tipoBadge, { backgroundColor: tipoColor(item.tipo) + '20' }]}>
                                    <View style={[styles.tipoDot, { backgroundColor: tipoColor(item.tipo) }]} />
                                </View>
                            </View>

                            {/* Content */}
                            <Text style={styles.postText}>{item.texto}</Text>

                            {/* Empresa tag */}
                            {item.empresaEtiquetada && (
                                <View style={styles.empresaTag}>
                                    <MaterialCommunityIcons name="at" size={14} color={Colors.primary} />
                                    <Text style={styles.empresaTagText}>{item.empresaEtiquetada}</Text>
                                </View>
                            )}

                            {/* Reactions */}
                            <View style={styles.reactionsRow}>
                                <View style={styles.reaction}>
                                    <MaterialCommunityIcons name="thumb-up-outline" size={16} color={Colors.dark.textSecondary} />
                                    <Text style={styles.reactionCount}>{item.reacciones.like}</Text>
                                </View>
                                <View style={styles.reaction}>
                                    <MaterialCommunityIcons name="alert-outline" size={16} color={Colors.warning} />
                                    <Text style={styles.reactionCount}>{item.reacciones.alerta}</Text>
                                </View>
                                <View style={styles.reaction}>
                                    <MaterialCommunityIcons name="shield-alert-outline" size={16} color={Colors.error} />
                                    <Text style={styles.reactionCount}>{item.reacciones.peligro}</Text>
                                </View>
                                <View style={styles.reaction}>
                                    <MaterialCommunityIcons name="information-outline" size={16} color={Colors.info} />
                                    <Text style={styles.reactionCount}>{item.reacciones.info}</Text>
                                </View>
                                <View style={[styles.reaction, { marginLeft: 'auto' }]}>
                                    <MaterialCommunityIcons name="comment-outline" size={16} color={Colors.dark.textSecondary} />
                                    <Text style={styles.reactionCount}>{item.comentarios}</Text>
                                </View>
                            </View>
                        </View>
                    );
                }}
            />

            {/* FAB */}
            <TouchableOpacity style={styles.fab} onPress={() => setShowComposer(true)} activeOpacity={0.8}>
                <MaterialCommunityIcons name="plus" size={28} color="#FFF" />
            </TouchableOpacity>

            {/* Composer */}
            <Modal visible={showComposer} transparent animationType="slide" onRequestClose={() => setShowComposer(false)}>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <TouchableOpacity onPress={() => setShowComposer(false)}>
                                <Text style={styles.cancelText}>Cancelar</Text>
                            </TouchableOpacity>
                            <Text style={styles.modalTitle}>Nueva publicación</Text>
                            <TouchableOpacity onPress={handlePublish}>
                                <Text style={[styles.publishText, !newText.trim() && { opacity: 0.3 }]}>Publicar</Text>
                            </TouchableOpacity>
                        </View>
                        <TextInput
                            style={styles.composerInput}
                            placeholder="¿Qué está pasando?"
                            placeholderTextColor={Colors.dark.textSecondary}
                            value={newText}
                            onChangeText={setNewText}
                            multiline
                            autoFocus
                        />
                        <View style={styles.composerActions}>
                            <TouchableOpacity style={styles.composerBtn}>
                                <MaterialCommunityIcons name="at" size={22} color={Colors.primary} />
                                <Text style={styles.composerBtnText}>Empresa</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.composerBtn}>
                                <MaterialCommunityIcons name="image-outline" size={22} color={Colors.primary} />
                                <Text style={styles.composerBtnText}>Imagen</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.dark.background, paddingTop: 60, paddingHorizontal: 20 },
    title: { ...Typography.heading1, color: Colors.dark.text, marginBottom: 16 },
    postCard: {
        backgroundColor: Colors.dark.surface, borderRadius: 16, padding: 16, marginBottom: 10,
        borderWidth: 1, borderColor: Colors.dark.surfaceMedium,
    },
    postHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
    postAvatar: {
        width: 38, height: 38, borderRadius: 19, backgroundColor: Colors.primary + '25',
        justifyContent: 'center', alignItems: 'center',
    },
    avatarText: { fontSize: 16, fontWeight: '700', color: Colors.primary },
    nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    postUser: { ...Typography.bodySmall, color: Colors.dark.text, fontWeight: '600' },
    rolChip: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
    rolChipText: { fontSize: 10, fontWeight: '600' },
    postDate: { ...Typography.caption, color: Colors.dark.textSecondary, fontSize: 11 },
    tipoBadge: { width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    tipoDot: { width: 8, height: 8, borderRadius: 4 },
    postText: { ...Typography.body, color: Colors.dark.text, lineHeight: 22, marginBottom: 8 },
    empresaTag: {
        flexDirection: 'row', alignItems: 'center', gap: 4,
        backgroundColor: Colors.primary + '10', paddingHorizontal: 8, paddingVertical: 4,
        borderRadius: 8, alignSelf: 'flex-start', marginBottom: 10,
    },
    empresaTagText: { ...Typography.caption, color: Colors.primary },
    reactionsRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
    reaction: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    reactionCount: { ...Typography.caption, color: Colors.dark.textSecondary },
    fab: {
        position: 'absolute', right: 20, bottom: 80,
        width: 56, height: 56, borderRadius: 28, backgroundColor: Colors.primary,
        justifyContent: 'center', alignItems: 'center',
        shadowColor: Colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 8,
    },
    // Composer Modal
    modalOverlay: { flex: 1, backgroundColor: Colors.overlay, justifyContent: 'flex-end' },
    modalContent: {
        backgroundColor: Colors.dark.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24,
        padding: 20, minHeight: 300,
    },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    cancelText: { ...Typography.body, color: Colors.dark.textSecondary },
    modalTitle: { ...Typography.heading3, color: Colors.dark.text },
    publishText: { ...Typography.body, color: Colors.primary, fontWeight: '700' },
    composerInput: {
        ...Typography.body, color: Colors.dark.text, minHeight: 120, textAlignVertical: 'top',
    },
    composerActions: { flexDirection: 'row', gap: 16, marginTop: 16, borderTopWidth: 1, borderTopColor: Colors.dark.surfaceMedium, paddingTop: 12 },
    composerBtn: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    composerBtnText: { ...Typography.caption, color: Colors.primary },
});
