import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom"
import { procesarTokenCallback } from "../services/spotifyAuthService";

export const SpotifyCallback = () =>{
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    useEffect(() =>{
        const tokens = procesarTokenCallback(searchParams);

        if(tokens){
            navigate('/', {replace: true}); //Redirige al home si el token se obtiene correctamente
        }else{
            alert('No se pudo vincular con su cuenta de Spotify');
            navigate('/', {replace: true})
        }
    }, [searchParams, navigate]);

    return(
        <div className="flex h-screen items-center justify-center bg-black text-white">
            <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin">
                    <p className="text-zinc-400 font-medium text-sm animate-pulse">
                        Vinculando tu cuenta con Spotify...
                    </p>
                </div>
            </div>
        </div>
    );
};