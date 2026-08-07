
export interface ContenidoAudioDto{
    id: string;
    nombre: string;
    creador: string;
    imagenUrl: string;
    duracionMs: number;
    tipo: 'Cancion' | 'Podcast';
}

export interface CancionDetalleDto{
    id: string,
    nombre: string;
    creador: string;
    imagenUrl: string;
    duracion: number;
    fechaLanzamiento: string;
}

export interface podcastDetalleDto{
    id: string;
    nombre: string;
    descripcion: string;
    creador: string;
    imagenUrl: string;
    totalEpisodios: number;
}