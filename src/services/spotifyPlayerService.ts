export interface SpotifyPlayer {
    addListener: (event: string, callback: (data: any) => void) => void;
    connect: () => Promise<boolean>;
    disconnect: () => void;
    getCurrentState: () => Promise<any>;
    pause: () => Promise<void>;
    resume: () => Promise<void>;
    seek: (positionMs: number) => Promise<void>;
    nextTrack: () => Promise<void>;
    previousTrack: () => Promise<void>;
    getVolume: () => Promise<number>;
    setVolume: (volume: number) => Promise<void>;
}

export const initializeSpotifyPlayer = (token: string): Promise<SpotifyPlayer> => {
    return new Promise((resolve, reject) => {
    const crearInstancia = () => {
      // @ts-ignore
        const player = new window.Spotify.Player({
        name: 'Spotify Clone Web Player',
        getOAuthToken: (cb: (t: string) => void) => cb(token),
        volume: 0.5,
        });

        player.addListener('initialization_error', ({ message }: { message: string }) => {
        console.error('Error de inicialización:', message);
        reject(message);
        });

        player.addListener('authentication_error', ({ message }: { message: string }) => {
        console.error('Error de autenticación:', message);
        reject(message);
        });

        player.addListener('account_error', ({ message }: { message: string }) => {
        console.error('Error de cuenta (Se requiere Spotify Premium):', message);
        reject(message);
        });

        player.addListener('playback_error', ({ message }: { message: string }) => {
        console.error('Error de reproducción:', message);
        });

        player.connect().then((success: boolean) => {
        if (success) {
            console.log('✅ Player conectado a Spotify SDK');
            resolve(player);
        } else {
            reject('No se pudo conectar el player');
                }
        });
    };

    // Si el SDK ya está cargado lo usamos, si no, esperamos al evento de Spotify
    // @ts-ignore
    if (window.Spotify) {
        crearInstancia();
    } else {
        window.onSpotifyWebPlaybackSDKReady = () => crearInstancia();
    }
    });
};

export const playTrack = async (
    deviceId: string,
    trackUri: string,
    token: string
): Promise<void> => {
    try {
    // 💡 ?device_id= es OBLIGATORIO para dirigir el audio a tu navegador
    const response = await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`, {
    method: 'PUT',
    headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
            },
            body: JSON.stringify({
            uris: [trackUri],
            }),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || 'No se pudo reproducir la canción');
    }
    } catch (error) {
    console.error('Error reproduciendo canción en Spotify:', error);
    throw error;
    }
};