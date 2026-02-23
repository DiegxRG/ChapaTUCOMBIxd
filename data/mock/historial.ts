// Historial de cobros mock
export interface Cobro {
    id: string;
    origen: string;
    destino: string;
    monto: number;
    metodo: 'efectivo' | 'virtual';
    hora: string;
    rutaNumero: string;
    pasajero?: string;
}

export const historialCobros: Cobro[] = [
    { id: 'cob-01', origen: 'Ancón', destino: 'Santa Rosa', monto: 1.5, metodo: 'efectivo', hora: '06:15', rutaNumero: '301' },
    { id: 'cob-02', origen: 'Santa Rosa', destino: 'Puente Piedra', monto: 2.0, metodo: 'virtual', hora: '06:22', rutaNumero: '301', pasajero: 'Ana García' },
    { id: 'cob-03', origen: 'Ancón', destino: 'Comas Norte', monto: 3.5, metodo: 'efectivo', hora: '06:30', rutaNumero: '301' },
    { id: 'cob-04', origen: 'Puente Piedra', destino: 'Comas Centro', monto: 3.0, metodo: 'efectivo', hora: '06:38', rutaNumero: '301' },
    { id: 'cob-05', origen: 'Comas Norte', destino: 'Independencia', monto: 3.5, metodo: 'virtual', hora: '06:45', rutaNumero: '301', pasajero: 'Jorge Paredes' },
    { id: 'cob-06', origen: 'Ancón', destino: 'Lima Centro', monto: 5.0, metodo: 'efectivo', hora: '06:52', rutaNumero: '301' },
    { id: 'cob-07', origen: 'Santa Rosa', destino: 'Comas Centro', monto: 3.5, metodo: 'efectivo', hora: '07:00', rutaNumero: '301' },
    { id: 'cob-08', origen: 'Puente Piedra', destino: 'Lima Centro', monto: 4.5, metodo: 'virtual', hora: '07:10', rutaNumero: '301', pasajero: 'Sofía Mendoza' },
    { id: 'cob-09', origen: 'Comas Norte', destino: 'Comas Centro', monto: 1.5, metodo: 'efectivo', hora: '07:18', rutaNumero: '301' },
    { id: 'cob-10', origen: 'Comas Centro', destino: 'Independencia', monto: 2.0, metodo: 'efectivo', hora: '07:25', rutaNumero: '301' },
    { id: 'cob-11', origen: 'Independencia', destino: 'Lima Centro', monto: 2.5, metodo: 'virtual', hora: '07:33', rutaNumero: '301', pasajero: 'Diego Ramos' },
    { id: 'cob-12', origen: 'Ancón', destino: 'Puente Piedra', monto: 3.5, metodo: 'efectivo', hora: '07:40', rutaNumero: '301' },
    { id: 'cob-13', origen: 'Santa Rosa', destino: 'Independencia', monto: 4.0, metodo: 'efectivo', hora: '07:48', rutaNumero: '301' },
    { id: 'cob-14', origen: 'Puente Piedra', destino: 'Comas Norte', monto: 1.5, metodo: 'virtual', hora: '07:55', rutaNumero: '301', pasajero: 'Elena Torres' },
    { id: 'cob-15', origen: 'Comas Centro', destino: 'Lima Centro', monto: 4.5, metodo: 'efectivo', hora: '08:02', rutaNumero: '301' },
    { id: 'cob-16', origen: 'Ancón', destino: 'Comas Centro', monto: 5.0, metodo: 'efectivo', hora: '08:10', rutaNumero: '301' },
    { id: 'cob-17', origen: 'Puente Piedra', destino: 'Independencia', monto: 3.5, metodo: 'virtual', hora: '08:18', rutaNumero: '301', pasajero: 'Fernando López' },
    { id: 'cob-18', origen: 'Comas Norte', destino: 'Lima Centro', monto: 4.0, metodo: 'efectivo', hora: '08:25', rutaNumero: '301' },
    { id: 'cob-19', origen: 'Santa Rosa', destino: 'Lima Centro', monto: 5.5, metodo: 'efectivo', hora: '08:33', rutaNumero: '301' },
    { id: 'cob-20', origen: 'Independencia', destino: 'Lima Centro', monto: 2.5, metodo: 'virtual', hora: '08:40', rutaNumero: '301', pasajero: 'Patricia Vargas' },
];

// Tickets del usuario
export interface Ticket {
    id: string;
    rutaNumero: string;
    empresa: string;
    origen: string;
    destino: string;
    monto: number;
    fecha: string;
    hora: string;
    qrData: string;
    validado: boolean;
}

export const ticketsMock: Ticket[] = [
    {
        id: 'ticket-001',
        rutaNumero: '301',
        empresa: 'El Veloz del Norte',
        origen: 'Puente Piedra',
        destino: 'Comas Centro',
        monto: 3.0,
        fecha: '2025-12-05',
        hora: '14:32',
        qrData: 'CHAPA-TX-001-301-PP-CC-3.00-20251205',
        validado: false,
    },
    {
        id: 'ticket-002',
        rutaNumero: '206',
        empresa: 'Transportes La Flecha',
        origen: 'Comas',
        destino: 'Miraflores',
        monto: 4.5,
        fecha: '2025-12-04',
        hora: '09:15',
        qrData: 'CHAPA-TX-002-206-CO-MI-4.50-20251204',
        validado: true,
    },
];
