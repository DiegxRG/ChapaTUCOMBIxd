import { Redirect } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import Colors from '../constants/colors';

export default function Index() {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color={Colors.primary} />
            </View>
        );
    }

    if (user) {
        // Redirigir al dashboard del rol
        switch (user.rol) {
            case 'chofer':
                return <Redirect href="/(chofer)/dashboard" />;
            case 'cobrador':
                return <Redirect href="/(cobrador)/cobrar" />;
            case 'usuario':
                return <Redirect href="/(usuario)/buscar-ruta" />;
        }
    }

    return <Redirect href="/(auth)/welcome" />;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.dark.background,
    },
});
