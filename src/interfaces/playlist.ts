export interface ContenidoAudioDto {
    id? : number;
    spotifyId: string;
    titulo?: string;
    artista?: string;
    duracionMs?: number;
    imagenUrl?: string;

}

export interface PlaylistDto{
    id: number;
    nombrePlaylist: string;
    descripcion: string;
    fechaCreacion: string;
    elementos: ContenidoAudioDto[];
}