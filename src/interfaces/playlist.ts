import type { ContenidoAudioDto } from "./contenidoAudio";

export interface PlaylistDto{
    id: number;
    nombrePlaylist: string;
    descripcion: string;
    fechaCreacion: string;
    elementos?: ContenidoAudioDto[];
}

export interface CrearPlaylistDto{
    nombre: string;
    descripcion?: string;
}

export interface AgregarContenidoPlaylistDto{
    id: number;
    spotifyId: string;
    tipo: string;
    nombre: string;
    creador: string;
    imagenUrl: string;
    duracionMs: number;
    previewUrl?: string;
}
