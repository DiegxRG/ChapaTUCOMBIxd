// Escala tipográfica — Inter
// Títulos: Inter Bold 20-28px | Cuerpo: Inter Regular 14-16px | Meta: Inter Medium 12px

const Typography = {
    // Tamaños
    sizes: {
        xs: 10,
        sm: 12,
        md: 14,
        base: 16,
        lg: 18,
        xl: 20,
        '2xl': 24,
        '3xl': 28,
        '4xl': 32,
        '5xl': 40,
    },

    // Pesos de fuente
    weights: {
        regular: '400' as const,
        medium: '500' as const,
        semibold: '600' as const,
        bold: '700' as const,
    },

    // Estilos predefinidos
    heading1: {
        fontSize: 28,
        fontWeight: '700' as const,
        fontFamily: 'Inter-Bold',
    },
    heading2: {
        fontSize: 24,
        fontWeight: '700' as const,
        fontFamily: 'Inter-Bold',
    },
    heading3: {
        fontSize: 20,
        fontWeight: '600' as const,
        fontFamily: 'Inter-SemiBold',
    },
    body: {
        fontSize: 16,
        fontWeight: '400' as const,
        fontFamily: 'Inter-Regular',
    },
    bodySmall: {
        fontSize: 14,
        fontWeight: '400' as const,
        fontFamily: 'Inter-Regular',
    },
    caption: {
        fontSize: 12,
        fontWeight: '500' as const,
        fontFamily: 'Inter-Medium',
    },
    metric: {
        fontSize: 32,
        fontWeight: '600' as const,
        fontFamily: 'Inter-SemiBold',
    },
};

export default Typography;
