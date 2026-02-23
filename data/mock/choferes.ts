// Choferes mock con posiciones GPS para simular movimiento en el mapa
export interface Chofer {
    id: string;
    nombre: string;
    placa: string;
    empresaId: string;
    empresaNombre: string;
    rutaId: string;
    rutaNumero: string;
    tipoVehiculo: string;
    posicionInicial: number; // índice en el array de coordenadas de la ruta
    velocidad: number; // puntos por tick (3 seg)
    activo: boolean;
}

export const choferes: Chofer[] = [
    {
        id: 'chofer-001',
        nombre: 'Carlos Mendoza',
        placa: 'ABC-123',
        empresaId: 'emp-001',
        empresaNombre: 'El Veloz del Norte',
        rutaId: 'ruta-301',
        rutaNumero: '301',
        tipoVehiculo: 'combi',
        posicionInicial: 2,
        velocidad: 1,
        activo: true,
    },
    {
        id: 'chofer-002',
        nombre: 'Roberto Huamán',
        placa: 'DEF-456',
        empresaId: 'emp-001',
        empresaNombre: 'El Veloz del Norte',
        rutaId: 'ruta-301',
        rutaNumero: '301',
        tipoVehiculo: 'combi',
        posicionInicial: 12,
        velocidad: 1,
        activo: true,
    },
    {
        id: 'chofer-003',
        nombre: 'José Paredes',
        placa: 'GHI-789',
        empresaId: 'emp-002',
        empresaNombre: 'Transportes La Flecha',
        rutaId: 'ruta-206',
        rutaNumero: '206',
        tipoVehiculo: 'micro',
        posicionInicial: 0,
        velocidad: 1,
        activo: true,
    },
    {
        id: 'chofer-004',
        nombre: 'Luis Chávez',
        placa: 'JKL-012',
        empresaId: 'emp-002',
        empresaNombre: 'Transportes La Flecha',
        rutaId: 'ruta-206',
        rutaNumero: '206',
        tipoVehiculo: 'micro',
        posicionInicial: 8,
        velocidad: 1,
        activo: true,
    },
    {
        id: 'chofer-005',
        nombre: 'Fernando López',
        placa: 'MNO-345',
        empresaId: 'emp-003',
        empresaNombre: 'Chino Express',
        rutaId: 'ruta-405',
        rutaNumero: '405',
        tipoVehiculo: 'bus',
        posicionInicial: 5,
        velocidad: 1,
        activo: true,
    },
];
