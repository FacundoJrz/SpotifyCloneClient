import api from "../api/api";
import type { SpotifyTokens } from "../interfaces/spotifyAuth";

export const iniciarLoginSpotify = (): void => {

    window.location.href = `${api.defaults.baseURL}/SpotifyAuth/login`;
};

export const procesarTokenCallback = (searchParams: URLSearchParams): SpotifyTokens | null =>{
    const accessToken = searchParams.get('access_token');
    const refreshToken = searchParams.get('refresh_token');
    const expiresIn = searchParams.get('expires_in')

    if(!accessToken || !refreshToken) return null;

    localStorage.setItem('spotify_access_token', accessToken);
    localStorage.setItem('spotify_refresh_token', refreshToken);

    return{
        accessToken: accessToken,
        refreshToken: refreshToken,
        expiresIn: Number (expiresIn) || 3600,
    };
};

export const refrescarSpotifyToken = async (refreshToken: string) =>{

    const response = await api.get(`/spotifyauth/refresh?refreshToken=${refreshToken}`);
    return response.data;
};

