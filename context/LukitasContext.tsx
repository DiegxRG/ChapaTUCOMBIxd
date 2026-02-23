import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface LukitasTransaction {
    id: string;
    tipo: 'recarga' | 'pago' | 'recompensa';
    monto: number;
    descripcion: string;
    fecha: string;
}

interface LukitasContextType {
    saldo: number;
    transacciones: LukitasTransaction[];
    recargar: (monto: number) => Promise<void>;
    pagar: (monto: number, descripcion: string) => Promise<boolean>;
    recibirRecompensa: (monto: number, descripcion: string) => Promise<void>;
}

const LukitasContext = createContext<LukitasContextType | undefined>(undefined);

export function LukitasProvider({ children }: { children: ReactNode }) {
    const [saldo, setSaldo] = useState(25.0); // Saldo demo inicial
    const [transacciones, setTransacciones] = useState<LukitasTransaction[]>([
        {
            id: 'tx-demo-1',
            tipo: 'recarga',
            monto: 50,
            descripcion: 'Recarga inicial',
            fecha: new Date(Date.now() - 86400000 * 3).toISOString(),
        },
        {
            id: 'tx-demo-2',
            tipo: 'pago',
            monto: -2.5,
            descripcion: 'Pasaje Ruta 301 — Ancón → Comas',
            fecha: new Date(Date.now() - 86400000 * 2).toISOString(),
        },
        {
            id: 'tx-demo-3',
            tipo: 'pago',
            monto: -3.0,
            descripcion: 'Pasaje Ruta 206 — Comas → Miraflores',
            fecha: new Date(Date.now() - 86400000).toISOString(),
        },
        {
            id: 'tx-demo-4',
            tipo: 'recompensa',
            monto: 0.1,
            descripcion: 'Ruta comunitaria validada — La Flecha Ruta 206',
            fecha: new Date(Date.now() - 3600000).toISOString(),
        },
    ]);

    useEffect(() => {
        loadLukitas();
    }, []);

    const loadLukitas = async () => {
        try {
            const savedSaldo = await AsyncStorage.getItem('lukitas_saldo');
            const savedTx = await AsyncStorage.getItem('lukitas_transacciones');
            if (savedSaldo) setSaldo(parseFloat(savedSaldo));
            if (savedTx) setTransacciones(JSON.parse(savedTx));
        } catch (e) {
            console.log('Error loading lukitas', e);
        }
    };

    const saveLukitas = async (newSaldo: number, newTx: LukitasTransaction[]) => {
        await AsyncStorage.setItem('lukitas_saldo', newSaldo.toString());
        await AsyncStorage.setItem('lukitas_transacciones', JSON.stringify(newTx));
    };

    const recargar = async (monto: number) => {
        const newSaldo = saldo + monto;
        const newTx: LukitasTransaction = {
            id: `tx-${Date.now()}`,
            tipo: 'recarga',
            monto,
            descripcion: `Recarga +${monto} Lukitas`,
            fecha: new Date().toISOString(),
        };
        const updated = [newTx, ...transacciones];
        setSaldo(newSaldo);
        setTransacciones(updated);
        await saveLukitas(newSaldo, updated);
    };

    const pagar = async (monto: number, descripcion: string) => {
        if (saldo < monto) return false;
        const newSaldo = saldo - monto;
        const newTx: LukitasTransaction = {
            id: `tx-${Date.now()}`,
            tipo: 'pago',
            monto: -monto,
            descripcion,
            fecha: new Date().toISOString(),
        };
        const updated = [newTx, ...transacciones];
        setSaldo(newSaldo);
        setTransacciones(updated);
        await saveLukitas(newSaldo, updated);
        return true;
    };

    const recibirRecompensa = async (monto: number, descripcion: string) => {
        const newSaldo = saldo + monto;
        const newTx: LukitasTransaction = {
            id: `tx-${Date.now()}`,
            tipo: 'recompensa',
            monto,
            descripcion,
            fecha: new Date().toISOString(),
        };
        const updated = [newTx, ...transacciones];
        setSaldo(newSaldo);
        setTransacciones(updated);
        await saveLukitas(newSaldo, updated);
    };

    return (
        <LukitasContext.Provider value={{ saldo, transacciones, recargar, pagar, recibirRecompensa }}>
            {children}
        </LukitasContext.Provider>
    );
}

export function useLukitas() {
    const context = useContext(LukitasContext);
    if (context === undefined) {
        throw new Error('useLukitas must be used within a LukitasProvider');
    }
    return context;
}
