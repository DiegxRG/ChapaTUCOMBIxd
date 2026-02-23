// Empresas peruanas ficticias para el demo
export interface Empresa {
    id: string;
    nombre: string;
    slogan: string;
    anioFundacion: number;
    flotaEstimada: number;
    rutas: string[];
    valoracion: number;
    totalValoraciones: number;
    colorRepresentativo: string;
    comentarios: Comentario[];
    fotos: string[]; // URLs placeholder
}

interface Comentario {
    id: string;
    usuario: string;
    texto: string;
    estrellas: number;
    fecha: string;
}

export const empresas: Empresa[] = [
    {
        id: 'emp-001',
        nombre: 'El Veloz del Norte',
        slogan: 'Siempre puntuales, siempre rápidos',
        anioFundacion: 2008,
        flotaEstimada: 35,
        rutas: ['301'],
        valoracion: 4.2,
        totalValoraciones: 234,
        colorRepresentativo: '#2563EB',
        fotos: ['veloz1', 'veloz2', 'veloz3', 'veloz4'],
        comentarios: [
            { id: 'c1', usuario: 'Rosa Huamán', texto: 'Siempre pasan a la hora, el cobrador es amable', estrellas: 5, fecha: '2025-12-01' },
            { id: 'c2', usuario: 'Pedro Quispe', texto: 'A veces muy lleno en hora punta, pero llega rápido', estrellas: 4, fecha: '2025-11-28' },
            { id: 'c3', usuario: 'María Sánchez', texto: 'El chofer maneja bien, no corre tanto como otros', estrellas: 4, fecha: '2025-11-20' },
            { id: 'c4', usuario: 'Luis Chávez', texto: 'Las combis están limpias, eso se agradece', estrellas: 5, fecha: '2025-11-15' },
            { id: 'c5', usuario: 'Carmen Rojas', texto: 'Precio justo para la distancia que recorre', estrellas: 4, fecha: '2025-11-10' },
        ],
    },
    {
        id: 'emp-002',
        nombre: 'Transportes La Flecha',
        slogan: 'De Comas a Miraflores sin parar',
        anioFundacion: 2012,
        flotaEstimada: 28,
        rutas: ['206'],
        valoracion: 3.8,
        totalValoraciones: 189,
        colorRepresentativo: '#DC2626',
        fotos: ['flecha1', 'flecha2', 'flecha3', 'flecha4'],
        comentarios: [
            { id: 'c6', usuario: 'Jorge Paredes', texto: 'Pasan seguido pero a veces se demoran mucho en la Av. Túpac Amaru', estrellas: 3, fecha: '2025-12-02' },
            { id: 'c7', usuario: 'Sofía Mendoza', texto: 'El cobrador siempre da vuelto, eso está bien', estrellas: 4, fecha: '2025-11-30' },
            { id: 'c8', usuario: 'Diego Ramos', texto: 'Me gusta que tienen asientos acolchados', estrellas: 4, fecha: '2025-11-25' },
            { id: 'c9', usuario: 'Valentina Cruz', texto: 'Una vez dejaron a mi abuela en media calle', estrellas: 2, fecha: '2025-11-18' },
            { id: 'c10', usuario: 'Andrés Flores', texto: 'Para lo que cobran está bien, no aspiren a más', estrellas: 4, fecha: '2025-11-12' },
        ],
    },
    {
        id: 'emp-003',
        nombre: 'Chino Express',
        slogan: 'Conectamos el norte con el sur',
        anioFundacion: 2015,
        flotaEstimada: 22,
        rutas: ['405'],
        valoracion: 4.5,
        totalValoraciones: 312,
        colorRepresentativo: '#16A34A',
        fotos: ['chino1', 'chino2', 'chino3', 'chino4'],
        comentarios: [
            { id: 'c11', usuario: 'Patricia Vargas', texto: 'De las mejores empresas, combis nuevas y limpias', estrellas: 5, fecha: '2025-12-03' },
            { id: 'c12', usuario: 'Roberto Silva', texto: 'Los choferes son educados, no se pelean con otros buses', estrellas: 5, fecha: '2025-11-29' },
            { id: 'c13', usuario: 'Elena Torres', texto: 'Precio un poco alto pero vale la pena', estrellas: 4, fecha: '2025-11-22' },
            { id: 'c14', usuario: 'Fernando López', texto: 'La mejor ruta para ir a San Isidro desde Puente Piedra', estrellas: 5, fecha: '2025-11-16' },
            { id: 'c15', usuario: 'Isabel Díaz', texto: 'Recomendada al 100%, pasan cada 15 minutos', estrellas: 4, fecha: '2025-11-08' },
        ],
    },
];
