import type { ContenidoAudioDto } from "./contenidoAudio";

export interface PlayerContextType{

    currentTrack: ContenidoAudioDto | null;
    isPlaying: boolean;
    currentTime: number;
    durationTime: number;
    volume: number;
    playTrack: (track: ContenidoAudioDto) => void;
    togglePlay: ()=> void;
    setVolume: (vol: number) => void;
    seek: (time: number) => void;
    // Opcional: token de Spotify y helper para setearlo desde el flujo de autenticación
    setSpotifyAccessToken?: (token: string | null) => void;
    isPremium?: boolean;
}