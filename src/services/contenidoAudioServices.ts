import api from "../api/api";
import type { ContenidoAudioDto } from "../interfaces/contenidoAudio";

export const buscarContenido = async (query: string): Promise<ContenidoAudioDto[]> =>{

    if(!query.trim()) return[];

    const response = await api.get<ContenidoAudioDto[]>('/ContenidoAudio/buscar',{
        params: { query },  
    });

    return response.data;
};