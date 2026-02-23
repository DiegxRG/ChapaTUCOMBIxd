import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type UserRole = 'chofer' | 'cobrador' | 'usuario';

export interface User {
    id: string;
    nombre: string;
    email: string;
    celular: string;
    rol: UserRole;
    // Chofer fields
    placa?: string;
    tipoVehiculo?: string;
    empresa?: string;
    numeroRuta?: string;
    // Common
    fotoPerfil?: string;
    dni?: string;
}

interface AuthContextType {
    user: User | null;
    role: UserRole | null;
    isLoading: boolean;
    selectedRole: UserRole | null;
    setSelectedRole: (role: UserRole) => void;
    login: (email: string, password: string) => Promise<void>;
    loginDemo: () => Promise<void>;
    register: (userData: Partial<User>) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USERS: Record<UserRole, User> = {
    chofer: {
        id: 'chofer-001',
        nombre: 'Carlos Mendoza',
        email: 'carlos@demo.com',
        celular: '987654321',
        rol: 'chofer',
        dni: '45678912',
        placa: 'ABC-123',
        tipoVehiculo: 'combi',
        empresa: 'El Veloz del Norte',
        numeroRuta: '301',
    },
    cobrador: {
        id: 'cobrador-001',
        nombre: 'Miguel Torres',
        email: 'miguel@demo.com',
        celular: '976543210',
        rol: 'cobrador',
        dni: '32165498',
    },
    usuario: {
        id: 'usuario-001',
        nombre: 'Ana García',
        email: 'ana@demo.com',
        celular: '965432109',
        rol: 'usuario',
    },
};

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [role, setRole] = useState<UserRole | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

    useEffect(() => {
        loadSession();
    }, []);

    const loadSession = async () => {
        try {
            const savedUser = await AsyncStorage.getItem('user');
            if (savedUser) {
                const parsed = JSON.parse(savedUser);
                setUser(parsed);
                setRole(parsed.rol);
            }
        } catch (e) {
            console.log('Error loading session', e);
        } finally {
            setIsLoading(false);
        }
    };

    const saveSession = async (userData: User) => {
        await AsyncStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        setRole(userData.rol);
    };

    const login = async (_email: string, _password: string) => {
        // Mock: any credentials work, use demo user for selected role
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1200));
        const demoUser = DEMO_USERS[selectedRole || 'usuario'];
        await saveSession(demoUser);
        setIsLoading(false);
    };

    const loginDemo = async () => {
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1200));
        const demoUser = DEMO_USERS[selectedRole || 'usuario'];
        await saveSession(demoUser);
        setIsLoading(false);
    };

    const register = async (userData: Partial<User>) => {
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1200));
        const newUser: User = {
            id: `${selectedRole}-${Date.now()}`,
            nombre: userData.nombre || 'Usuario Demo',
            email: userData.email || 'demo@chapatucombi.pe',
            celular: userData.celular || '999999999',
            rol: selectedRole || 'usuario',
            ...userData,
        };
        await saveSession(newUser);
        setIsLoading(false);
    };

    const logout = async () => {
        await AsyncStorage.removeItem('user');
        setUser(null);
        setRole(null);
        setSelectedRole(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                role,
                isLoading,
                selectedRole,
                setSelectedRole,
                login,
                loginDemo,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
