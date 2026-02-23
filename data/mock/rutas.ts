// Rutas de transporte con coordenadas GPS reales de Lima
export interface Paradero {
    id: string;
    nombre: string;
    latitude: number;
    longitude: number;
}

export interface Ruta {
    id: string;
    numero: string;
    empresaId: string;
    empresaNombre: string;
    paraderos: Paradero[];
    preciosPorTramo: number[]; // precio entre paradero[i] y paradero[i+1]
    horarioSalida: string; // cada X min
    tiempoTotalEstimado: string;
    colorRuta: string;
    coordenadas: { latitude: number; longitude: number }[]; // polyline completa
}

export const rutas: Ruta[] = [
    {
        id: 'ruta-301',
        numero: '301',
        empresaId: 'emp-001',
        empresaNombre: 'El Veloz del Norte',
        paraderos: [
            { id: 'p1', nombre: 'Ancón - Plaza de Armas', latitude: -11.7745, longitude: -77.1535 },
            { id: 'p2', nombre: 'Santa Rosa', latitude: -11.7973, longitude: -77.1431 },
            { id: 'p3', nombre: 'Puente Piedra - Mercado', latitude: -11.8621, longitude: -77.0759 },
            { id: 'p4', nombre: 'Comas Norte', latitude: -11.9100, longitude: -77.0500 },
            { id: 'p5', nombre: 'Comas Centro', latitude: -11.9350, longitude: -77.0430 },
            { id: 'p6', nombre: 'Independencia', latitude: -11.9870, longitude: -77.0430 },
            { id: 'p7', nombre: 'Lima Centro - Plaza San Martín', latitude: -12.0520, longitude: -77.0350 },
        ],
        preciosPorTramo: [1.5, 2.0, 1.5, 1.5, 2.0, 2.5],
        horarioSalida: 'Cada 15 min (5:00 AM - 10:00 PM)',
        tiempoTotalEstimado: '1h 45min',
        colorRuta: '#2563EB',
        coordenadas: [
            { latitude: -11.7745, longitude: -77.1535 },
            { latitude: -11.7800, longitude: -77.1500 },
            { latitude: -11.7850, longitude: -77.1480 },
            { latitude: -11.7973, longitude: -77.1431 },
            { latitude: -11.8100, longitude: -77.1300 },
            { latitude: -11.8300, longitude: -77.1100 },
            { latitude: -11.8500, longitude: -77.0900 },
            { latitude: -11.8621, longitude: -77.0759 },
            { latitude: -11.8750, longitude: -77.0650 },
            { latitude: -11.8900, longitude: -77.0560 },
            { latitude: -11.9100, longitude: -77.0500 },
            { latitude: -11.9200, longitude: -77.0470 },
            { latitude: -11.9350, longitude: -77.0430 },
            { latitude: -11.9500, longitude: -77.0430 },
            { latitude: -11.9700, longitude: -77.0430 },
            { latitude: -11.9870, longitude: -77.0430 },
            { latitude: -12.0000, longitude: -77.0400 },
            { latitude: -12.0200, longitude: -77.0380 },
            { latitude: -12.0400, longitude: -77.0360 },
            { latitude: -12.0520, longitude: -77.0350 },
        ],
    },
    {
        id: 'ruta-206',
        numero: '206',
        empresaId: 'emp-002',
        empresaNombre: 'Transportes La Flecha',
        paraderos: [
            { id: 'p8', nombre: 'Comas - Av. Túpac Amaru', latitude: -11.9350, longitude: -77.0430 },
            { id: 'p9', nombre: 'Los Olivos', latitude: -11.9650, longitude: -77.0680 },
            { id: 'p10', nombre: 'San Martín de Porres', latitude: -11.9950, longitude: -77.0800 },
            { id: 'p11', nombre: 'Cercado de Lima', latitude: -12.0460, longitude: -77.0280 },
            { id: 'p12', nombre: 'San Isidro', latitude: -12.0970, longitude: -77.0360 },
            { id: 'p13', nombre: 'Miraflores - Parque Kennedy', latitude: -12.1197, longitude: -77.0311 },
        ],
        preciosPorTramo: [2.0, 1.5, 2.5, 2.0, 2.0],
        horarioSalida: 'Cada 20 min (5:30 AM - 9:30 PM)',
        tiempoTotalEstimado: '1h 30min',
        colorRuta: '#DC2626',
        coordenadas: [
            { latitude: -11.9350, longitude: -77.0430 },
            { latitude: -11.9450, longitude: -77.0530 },
            { latitude: -11.9550, longitude: -77.0600 },
            { latitude: -11.9650, longitude: -77.0680 },
            { latitude: -11.9750, longitude: -77.0740 },
            { latitude: -11.9850, longitude: -77.0780 },
            { latitude: -11.9950, longitude: -77.0800 },
            { latitude: -12.0100, longitude: -77.0700 },
            { latitude: -12.0250, longitude: -77.0500 },
            { latitude: -12.0460, longitude: -77.0280 },
            { latitude: -12.0600, longitude: -77.0300 },
            { latitude: -12.0800, longitude: -77.0340 },
            { latitude: -12.0970, longitude: -77.0360 },
            { latitude: -12.1050, longitude: -77.0340 },
            { latitude: -12.1120, longitude: -77.0330 },
            { latitude: -12.1197, longitude: -77.0311 },
        ],
    },
    {
        id: 'ruta-405',
        numero: '405',
        empresaId: 'emp-003',
        empresaNombre: 'Chino Express',
        paraderos: [
            { id: 'p14', nombre: 'Puente Piedra - Zapallal', latitude: -11.8550, longitude: -77.0750 },
            { id: 'p15', nombre: 'Carabayllo', latitude: -11.8750, longitude: -77.0400 },
            { id: 'p16', nombre: 'Comas Sur', latitude: -11.9400, longitude: -77.0350 },
            { id: 'p17', nombre: 'Independencia - Mega Plaza', latitude: -11.9870, longitude: -77.0560 },
            { id: 'p18', nombre: 'Rímac', latitude: -12.0250, longitude: -77.0320 },
            { id: 'p19', nombre: 'Cercado - Av. Abancay', latitude: -12.0560, longitude: -77.0260 },
            { id: 'p20', nombre: 'San Isidro - Camino Real', latitude: -12.0980, longitude: -77.0280 },
        ],
        preciosPorTramo: [2.0, 2.0, 2.5, 2.0, 2.0, 3.0],
        horarioSalida: 'Cada 18 min (5:00 AM - 10:30 PM)',
        tiempoTotalEstimado: '2h 00min',
        colorRuta: '#16A34A',
        coordenadas: [
            { latitude: -11.8550, longitude: -77.0750 },
            { latitude: -11.8600, longitude: -77.0650 },
            { latitude: -11.8680, longitude: -77.0500 },
            { latitude: -11.8750, longitude: -77.0400 },
            { latitude: -11.8900, longitude: -77.0380 },
            { latitude: -11.9100, longitude: -77.0360 },
            { latitude: -11.9250, longitude: -77.0355 },
            { latitude: -11.9400, longitude: -77.0350 },
            { latitude: -11.9600, longitude: -77.0420 },
            { latitude: -11.9750, longitude: -77.0500 },
            { latitude: -11.9870, longitude: -77.0560 },
            { latitude: -12.0000, longitude: -77.0480 },
            { latitude: -12.0120, longitude: -77.0400 },
            { latitude: -12.0250, longitude: -77.0320 },
            { latitude: -12.0400, longitude: -77.0290 },
            { latitude: -12.0560, longitude: -77.0260 },
            { latitude: -12.0700, longitude: -77.0270 },
            { latitude: -12.0850, longitude: -77.0275 },
            { latitude: -12.0980, longitude: -77.0280 },
        ],
    },
];
