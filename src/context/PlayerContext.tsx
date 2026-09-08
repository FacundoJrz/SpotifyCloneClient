import { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import type { ReactNode } from "react";
import type { ContenidoAudioDto } from "../interfaces/contenidoAudio";
import type { PlayerContextType } from "../interfaces/player";
import { playTrack as spotifyPlayTrack, playTracks as spotifyPlayTracks } from "../services/spotifyPlayerService";

declare global {
    interface Window {
    onSpotifyWebPlaybackSDKReady: () => void;
    Spotify: any;
    }
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider = ({ children }: { children: ReactNode }) => {
    const [currentTrack, SetCurrentTrack] = useState<ContenidoAudioDto | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [durationTime, setDurationTime] = useState(0);
    const [volume, setVolumeState] = useState(0.7);
    const [queue, setQueue] = useState<ContenidoAudioDto[]>([]);
    const [queueIndex, setQueueIndex] = useState(0);

    const audioRef = useRef<HTMLAudioElement | null>(null);
    const spotifyPlayerRef = useRef<any | null>(null);

    const [spotifyAccessToken, setSpotifyAccessTokenState] = useState<string | null>(null);
    const [isPremium, setIsPremium] = useState(false);
    const [spotifyDeviceId, setSpotifyDeviceId] = useState<string | null>(null);

  // 1. Manejo del elemento Audio HTML5 estándar (fallback preview)
useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.volume = volume;
    const audio = audioRef.current;

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDurationTime(audio.duration);
    const handleEnded = () => {
        if (spotifyPlayerRef.current && isPremium) return;

        if (!queue.length) {
            setIsPlaying(false);
            return;
        }

        if (queue.length > 1) {
            const nextIndex = (queueIndex + 1) % queue.length;
            setQueueIndex(nextIndex);
            const nextSong = queue[nextIndex];
            if (!nextSong) return;

            if (audioRef.current) {
                audioRef.current.src = nextSong.previewUrl ?? "";
                audioRef.current.currentTime = 0;
                audioRef.current.play();
            }
            SetCurrentTrack(nextSong);
            setIsPlaying(true);
        } else {
            setIsPlaying(false);
        }
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    return () => {
        audio.removeEventListener("timeupdate", handleTimeUpdate);
        audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
        audio.removeEventListener("ended", handleEnded);
        audio.pause();
                };
        }, [queue, queueIndex, isPremium]);
        

  // 2. Leer token desde localStorage con la clave correcta
useEffect(() => {
    const token = localStorage.getItem("spotify_access_token");
    if (token) setSpotifyAccessTokenState(token);
        }, []);

  // 3. Inicializar Spotify Web Playback SDK dinámicamente
useEffect(() => {
    if (!spotifyAccessToken) return;
    let mounted = true;

    const inicializarSDK = async () => {
    try {
        const me = await fetch("https://api.spotify.com/v1/me", {
        headers: { Authorization: `Bearer ${spotifyAccessToken}` },
        }).then((r) => r.json());

        setIsPremium(me?.product === "premium");

        window.onSpotifyWebPlaybackSDKReady = () => {
        if (!mounted) return;

        const player = new window.Spotify.Player({
            name: "Spotify Clone Web Player",
            getOAuthToken: (cb: (t: string) => void) => cb(spotifyAccessToken),
            volume: volume,
        });

        player.addListener("ready", ({ device_id }: { device_id: string }) => {
            setSpotifyDeviceId(device_id);
        });

        player.addListener("player_state_changed", (state: any) => {
            if (!state) {
                setIsPlaying(false);
                return;
            }

            const currentUri = state.track_window?.current_track?.uri;
            if (currentUri && queue.length) {
                const matchedIndex = queue.findIndex((track) => `spotify:track:${track.spotifyId}` === currentUri);
                if (matchedIndex >= 0) {
                    setQueueIndex(matchedIndex);
                    SetCurrentTrack(queue[matchedIndex]);
                }
            }

            setCurrentTime(state.position / 1000);
            setDurationTime(state.duration / 1000);
            setIsPlaying(!state.paused);
            });

            player.connect();
            spotifyPlayerRef.current = player;
        };

        // Inyectar el script solo si no existe en el DOM
        if (!document.getElementById("spotify-sdk")) {
            const script = document.createElement("script");
            script.id = "spotify-sdk";
            script.src = "https://sdk.scdn.co/spotify-player.js";
            script.async = true;
            document.body.appendChild(script);
        } else if (window.Spotify) {
            window.onSpotifyWebPlaybackSDKReady();
        }
            } catch (err) {
        console.error("Error al inicializar el SDK de Spotify:", err);
            }
    };

    inicializarSDK();

    return () => {
        mounted = false;
            if (spotifyPlayerRef.current) {
            spotifyPlayerRef.current.disconnect();
            spotifyPlayerRef.current = null;
            }
    };
    }, [spotifyAccessToken]);

const setSpotifyAccessToken = useCallback((token: string | null) => {
    setSpotifyAccessTokenState(token);
    if (token) localStorage.setItem("spotify_access_token", token);
    else localStorage.removeItem("spotify_access_token");
    }, []);

const playViaSpotify = useCallback(
    async (spotifyId: string, track: ContenidoAudioDto) => {
    if (!spotifyAccessToken || !spotifyDeviceId) return false;
    try {
        if (audioRef.current) audioRef.current.pause();
        const uri = `spotify:track:${spotifyId}`;
        await spotifyPlayTrack(spotifyDeviceId, uri, spotifyAccessToken);

        SetCurrentTrack(track);
        setIsPlaying(true);
        return true;
        } catch (err) {
        console.error("Error al reproducir vía Spotify SDK:", err);
        return false;
        }
    },
    [spotifyAccessToken, spotifyDeviceId]
        );

const playSpotifyQueue = useCallback(async (tracks: ContenidoAudioDto[], startIndex = 0) => {
    if (!spotifyAccessToken || !spotifyDeviceId || !tracks.length) return false;

    const validTracks = tracks.filter((track) => track.spotifyId);
    if (!validTracks.length) return false;

    const uris = validTracks.map((track) => `spotify:track:${track.spotifyId}`);

    try {
        if (audioRef.current) audioRef.current.pause();
        await spotifyPlayTracks(spotifyDeviceId, uris, spotifyAccessToken, startIndex);

        const startTrack = validTracks[startIndex] ?? validTracks[0];
        if (startTrack) {
            SetCurrentTrack(startTrack);
            setIsPlaying(true);
        }
        return true;
    } catch (err) {
        console.error("Error al reproducir la cola vía Spotify SDK:", err);
        return false;
    }
}, [spotifyAccessToken, spotifyDeviceId]);

const playTrack = async (track: ContenidoAudioDto) => {
    if (spotifyAccessToken && isPremium && track.spotifyId) {
        const ok = await playViaSpotify(track.spotifyId, track);
        if (ok) return;
    }

    if (!track.previewUrl || track.previewUrl === "undefined" || !/^https?:\/\//i.test(track.previewUrl)) {
        alert("Este contenido no tiene preview o no está disponible.");
        return;
    }

    if (audioRef.current) {
        audioRef.current.src = track.previewUrl;
        audioRef.current.currentTime = 0;
        audioRef.current.play();
        SetCurrentTrack(track);
        setIsPlaying(true);
        }
    };

const playQueue = useCallback(async (tracks: ContenidoAudioDto[], startIndex = 0) => {
    if (!tracks.length) return;

    const safeIndex = Math.min(Math.max(startIndex, 0), tracks.length - 1);
    setQueue(tracks);
    setQueueIndex(safeIndex);

    if (spotifyAccessToken && isPremium && tracks.some((track) => track.spotifyId)) {
        const ok = await playSpotifyQueue(tracks, safeIndex);
        if (ok) return;
    }

    const selected = tracks[safeIndex];
    if (!selected) return;

    void playTrack(selected);
}, [spotifyAccessToken, isPremium, playSpotifyQueue, playTrack]);

const nextTrack = useCallback(() => {
    if (!queue.length) return;

    if (spotifyPlayerRef.current && isPremium) {
        spotifyPlayerRef.current.nextTrack();
        return;
    }

    const nextIndex = (queueIndex + 1) % queue.length;
    setQueueIndex(nextIndex);
    const track = queue[nextIndex];
    if (track) {
        void playTrack(track);
    }
}, [queue, queueIndex, isPremium, playTrack]);

const previousTrack = useCallback(() => {
    if (!queue.length) return;

    if (spotifyPlayerRef.current && isPremium) {
        spotifyPlayerRef.current.previousTrack();
        return;
    }

    const previousIndex = (queueIndex - 1 + queue.length) % queue.length;
    setQueueIndex(previousIndex);
    const track = queue[previousIndex];
    if (track) {
        void playTrack(track);
    }
}, [queue, queueIndex, isPremium, playTrack]);

const togglePlay = () => {
    if (spotifyPlayerRef.current && isPremium) {
        spotifyPlayerRef.current.togglePlay();
        return;
    }

    if (!audioRef.current || !currentTrack) return;
    if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
    } else {
        audioRef.current.play();
        setIsPlaying(true);
    }
        };

const shuffleArray = <T,>(items: T[]) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
        };

const playShuffleQueue = useCallback(async (tracks: ContenidoAudioDto[]) => {
    if (!tracks.length) return;

    const shuffled = shuffleArray(tracks);
    setQueue(shuffled);
    setQueueIndex(0);

    if (spotifyAccessToken && isPremium && shuffled.some((track) => track.spotifyId)) {
        const ok = await playSpotifyQueue(shuffled, 0);
        if (ok) return;
    }

    void playTrack(shuffled[0]);
}, [spotifyAccessToken, isPremium, playSpotifyQueue, playTrack]);

const setVolume = (val: number) => {
    setVolumeState(val);
    if (audioRef.current) audioRef.current.volume = val;
    if (spotifyPlayerRef.current) spotifyPlayerRef.current.setVolume(val);
        };

const seek = (time: number) => {
    if (spotifyPlayerRef.current && isPremium) {
        spotifyPlayerRef.current.seek(time * 1000);
        return;
    }
    if (audioRef.current) {
        audioRef.current.currentTime = time;
        setCurrentTime(time);
    }
        };

return (
    <PlayerContext.Provider
        value={{
        currentTrack,
        isPlaying,
        currentTime,
        durationTime,
        volume,
        playTrack,
        playQueue,
        playShuffleQueue,
        nextTrack,
        previousTrack,
        togglePlay,
        setVolume,
        seek,
        setSpotifyAccessToken,
        isPremium,
            }}
    >
    {children}
    </PlayerContext.Provider>
        );
    };

export const usePlayer = () => {
    const context = useContext(PlayerContext);
    if (!context) throw new Error("usePlayer debe usarse dentro de un PlayerProvider");
    return context;
};