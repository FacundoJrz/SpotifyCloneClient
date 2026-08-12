import api from "../api/api";
import type { AgregarContenidoPlaylistDto, CrearPlaylistDto, PlaylistDto } from "../interfaces/playlist";


const usuario = JSON.parse(localStorage.getItem('usuario') ?? '{}');
const usuarioId = usuario.id;

export const getMisPlaylists = async(): Promise<PlaylistDto[]> =>{
    const { data } = await api.get<PlaylistDto[]>(`Playlist/usuario/${usuarioId}`);
    return data; 
};

export const getPlaylistById = async(playlistId: number): Promise<PlaylistDto> =>{
    const { data } = await api.get<PlaylistDto>(`Playlist/${playlistId}`)
    return data;
};

export const crearPlaylists = async (dto: CrearPlaylistDto): Promise<PlaylistDto> =>{
    const { data } = await api.post<PlaylistDto>(`/Playlist/usuario/${usuarioId}`, dto);
    return data;
}; 

export const agregarContenidoPlaylist = async ( playlistId: number, dto: AgregarContenidoPlaylistDto):
    Promise<boolean> =>{
        const { data } = await api.post<boolean>(`Playlist/${playlistId}/contenido`, dto);
        return data;
    }; 

export const eliminarContenidoPlaylist = async(playlistId: number, contenidoId: string):
    Promise<void> =>{
        await api.delete(`Playlist/${playlistId}/contenido/${contenidoId}`)
    }; 

export const eliminarPlaylist =  async (playlistId: number): Promise<void> =>{

    await api.delete(`Playlist/${playlistId}`);
};