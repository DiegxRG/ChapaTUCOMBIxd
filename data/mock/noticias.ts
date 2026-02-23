// Feed de noticias mock con 15 posts variados
export interface Post {
    id: string;
    usuario: string;
    rol: 'chofer' | 'cobrador' | 'usuario';
    avatar?: string;
    texto: string;
    imagen?: string;
    empresaEtiquetada?: string;
    tipo: 'incidente' | 'alerta' | 'informacion' | 'general' | 'peligro';
    reacciones: {
        like: number;
        alerta: number;
        peligro: number;
        info: number;
    };
    comentarios: number;
    fecha: string; // ISO string
}

const ahora = Date.now();
const min = (m: number) => new Date(ahora - m * 60000).toISOString();
const hora = (h: number) => new Date(ahora - h * 3600000).toISOString();
const dia = (d: number) => new Date(ahora - d * 86400000).toISOString();

export const noticias: Post[] = [
    {
        id: 'post-01',
        usuario: 'Rosa Huamán',
        rol: 'usuario',
        texto: '🚨 Accidente en Av. Túpac Amaru a la altura de Comas Centro. Hay tráfico de una hora. Eviten esa zona.',
        tipo: 'incidente',
        empresaEtiquetada: 'El Veloz del Norte',
        reacciones: { like: 5, alerta: 32, peligro: 18, info: 7 },
        comentarios: 12,
        fecha: min(5),
    },
    {
        id: 'post-02',
        usuario: 'Carlos Mendoza',
        rol: 'chofer',
        texto: 'Ojo choferes de la Ruta 301, la Av. Panamericana Norte está cerrada por obras desde km 22. Desvíen por la auxiliar.',
        tipo: 'alerta',
        reacciones: { like: 15, alerta: 8, peligro: 2, info: 20 },
        comentarios: 6,
        fecha: min(18),
    },
    {
        id: 'post-03',
        usuario: 'María Sánchez',
        rol: 'usuario',
        texto: '¡Cuidado! En el paradero de Puente Piedra un señor intentó robar celulares dentro de la combi de @Chino Express. Tengan cuidado.',
        tipo: 'peligro',
        empresaEtiquetada: 'Chino Express',
        reacciones: { like: 3, alerta: 45, peligro: 28, info: 5 },
        comentarios: 23,
        fecha: min(42),
    },
    {
        id: 'post-04',
        usuario: 'Miguel Torres',
        rol: 'cobrador',
        texto: 'Hoy la ruta 206 tiene menos tráfico que de costumbre, los pasajeros están llegando rapidito 🚌💨',
        tipo: 'informacion',
        reacciones: { like: 22, alerta: 0, peligro: 0, info: 8 },
        comentarios: 3,
        fecha: hora(1),
    },
    {
        id: 'post-05',
        usuario: 'Jorge Paredes',
        rol: 'usuario',
        texto: 'Alguien sabe si @Transportes La Flecha pasa por la Av. Arequipa? Necesito ir a Miraflores desde Los Olivos.',
        tipo: 'general',
        empresaEtiquetada: 'Transportes La Flecha',
        reacciones: { like: 2, alerta: 0, peligro: 0, info: 15 },
        comentarios: 8,
        fecha: hora(2),
    },
    {
        id: 'post-06',
        usuario: 'Sofía Mendoza',
        rol: 'usuario',
        texto: 'Les cuento que hoy viajé en @El Veloz del Norte y el cobrador fue super amable, me ayudó con mis bolsas. Así sí da gusto viajar 💛',
        tipo: 'general',
        empresaEtiquetada: 'El Veloz del Norte',
        reacciones: { like: 45, alerta: 0, peligro: 0, info: 2 },
        comentarios: 7,
        fecha: hora(3),
    },
    {
        id: 'post-07',
        usuario: 'Roberto Huamán',
        rol: 'chofer',
        texto: '⚠️ Fiscalizadores de la ATU en Av. Abancay. Choferes ojo con sus documentos al día.',
        tipo: 'alerta',
        reacciones: { like: 8, alerta: 35, peligro: 5, info: 30 },
        comentarios: 15,
        fecha: hora(4),
    },
    {
        id: 'post-08',
        usuario: 'Diego Ramos',
        rol: 'usuario',
        texto: 'El tráfico en la Av. Universitaria está imposible por manifestación. Mejor tomen otra ruta. Estoy aquí hace 40 minutos sin avanzar.',
        tipo: 'incidente',
        reacciones: { like: 3, alerta: 28, peligro: 5, info: 12 },
        comentarios: 9,
        fecha: hora(5),
    },
    {
        id: 'post-09',
        usuario: 'Valentina Cruz',
        rol: 'usuario',
        texto: 'Dato: las combis de @Chino Express ahora tienen wifi gratis 📶 No sé si será temporal pero funciona bien.',
        tipo: 'informacion',
        empresaEtiquetada: 'Chino Express',
        reacciones: { like: 67, alerta: 0, peligro: 0, info: 25 },
        comentarios: 18,
        fecha: hora(7),
    },
    {
        id: 'post-10',
        usuario: 'José Paredes',
        rol: 'chofer',
        texto: 'Buen día compañeros! Hoy la ruta 206 sale con retraso de 10 min por la lluvia de anoche que dejó pistas mojadas. Vayan con cuidado.',
        tipo: 'informacion',
        reacciones: { like: 12, alerta: 5, peligro: 0, info: 18 },
        comentarios: 4,
        fecha: hora(9),
    },
    {
        id: 'post-11',
        usuario: 'Patricia Vargas',
        rol: 'usuario',
        texto: '@Transportes La Flecha hoy pasó de largo en mi paradero de siempre. El chofer ni siquiera miró. Pésimo servicio.',
        tipo: 'incidente',
        empresaEtiquetada: 'Transportes La Flecha',
        reacciones: { like: 8, alerta: 15, peligro: 3, info: 2 },
        comentarios: 11,
        fecha: hora(12),
    },
    {
        id: 'post-12',
        usuario: 'Andrés Flores',
        rol: 'cobrador',
        texto: 'Ayer encontré un celular en mi combi ruta 301. Si alguien lo perdió ayer en la tarde, escríbame por interno.',
        tipo: 'general',
        reacciones: { like: 89, alerta: 0, peligro: 0, info: 5 },
        comentarios: 32,
        fecha: dia(1),
    },
    {
        id: 'post-13',
        usuario: 'Elena Torres',
        rol: 'usuario',
        texto: 'Sugerencia para la app: sería genial poder guardar rutas favoritas para no buscar siempre lo mismo. ¿Los devs leerán esto? 😅',
        tipo: 'general',
        reacciones: { like: 120, alerta: 0, peligro: 0, info: 8 },
        comentarios: 25,
        fecha: dia(1),
    },
    {
        id: 'post-14',
        usuario: 'Fernando López',
        rol: 'chofer',
        texto: 'Feliz de completar mi día #500 como chofer de @Chino Express. Gracias a todos los pasajeros que viajan con nosotros todos los días. 🚌❤️',
        tipo: 'general',
        empresaEtiquetada: 'Chino Express',
        reacciones: { like: 215, alerta: 0, peligro: 0, info: 3 },
        comentarios: 40,
        fecha: dia(2),
    },
    {
        id: 'post-15',
        usuario: 'Isabel Díaz',
        rol: 'usuario',
        texto: '📢 Aumento de pasaje en varias rutas desde el lunes. El pasaje mínimo sube de S/1.50 a S/2.00. Preparen sus Lukitas 💰',
        tipo: 'alerta',
        reacciones: { like: 10, alerta: 55, peligro: 8, info: 40 },
        comentarios: 35,
        fecha: dia(3),
    },
];
