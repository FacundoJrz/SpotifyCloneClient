import { useEffect, useState } from "react";
import { Play, Music2, Plus } from "lucide-react";
import type { UsuarioDto } from "../interfaces/auth";
import type { PlaylistDto } from "../interfaces/playlist";
import { getMisPlaylists } from "../services/playlistService";
export const HomePage = () => {
    const [user, setUser] = useState<UsuarioDto | null>(null);
    const [playlist, setPlaylist] = useState<PlaylistDto[]>([])

    useEffect(()=>{
        const storedUser = localStorage.getItem('usuario');
        if(storedUser){
            try{
                setUser(JSON.parse(storedUser));   
            }catch(error){
                console.error("Error al hacer parse de usuario", error);    
            }
        }
    },[])

    useEffect(() =>{
        const cargarPlaylists = async () =>{
            try{
                const data = await getMisPlaylists();
                setPlaylist(Array.isArray(data) ? data : [data])
            }catch(err){
                console.error("Error al cargar playlists del usuario", err);
            }
        };
        cargarPlaylists()
    },[])

    const userName = user?.nombre || 'Usuario';
    const initial = userName.charAt(0).toUpperCase();

    return(
        <div className="space-y-8">
            {/*banner de info de usuario*/}
            <header className="flex items-end gap-6 bg-gradient-to-b from-indigo-900/40 to-transparent -m-6 p-8 mb-2">
                <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-zinc-800 shadow-2xl flex items-center justify-center text-zinc-300 border-4 border-zinc-900/40 overflow-hidden flex-shrink-0">
                    <span className="text-5xl font-black">{initial}</span>
                </div>

                <div className="flex flex-col gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                        Perfil Público
                    </span> 
                    <h1 className="text-3xl md:text-6xl font-black text-white tracking-tight">
                        {userName}
                    </h1>
                    <div className="flex items-center gap-2 text-sm text-zinc-300 font-medium mt-1">
                        <span>{user?.email}</span>
                        <span>•</span>
                        <span>{playlist.length} Playlist creadas</span>
                    </div>
                </div>
            </header>

            {/*Playlist del Usuario*/}
            <section className="space-y-4">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">
                            Tus Playlists
                        </h2>
                        <p className="text-sm text-zinc-400">
                            Playlists Guardadas
                        </p>
                    </div>
                    
                    <button className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-full transition shadow-lg hover:scale-105 cursor-pointer">
                        <Plus className="w-4 h-4" />
                        Nueva Playlist
                    </button>
                </div>

                {/* Grilla de playlists del usuario*/}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {playlist.map((playlist) => {
                        const portadaPlaylist =
                        playlist.elementos?.find((item) => item.imagenUrl)?.imagenUrl ?? null;

                        return (
                    <div
                    key={playlist.id}
                    className="group relative bg-zinc-900/40 hover:bg-zinc-800/60 p-4 rounded-md transition-all duration-300 cursor-pointer flex flex-col justify-between"
                    >
                    <div>
                        <div className="relative mb-4 aspect-square rounded-md bg-zinc-800/80 flex items-center justify-center shadow-lg overflow-hidden">
                        {portadaPlaylist ? (
                            <img
                            src={portadaPlaylist}
                            alt={playlist.nombrePlaylist}
                            className="w-full h-full object-cover"
                            />
                        ) : (
                            <Music2 className="w-16 h-16 text-zinc-600 group-hover:scale-110 transition duration-300" />
                        )}

                        <button className="absolute right-2 bottom-2 w-11 h-11 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 hover:bg-emerald-400">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                        </button>
                        </div>

                        <h3 className="font-bold text-white text-sm truncate">
                        {playlist.nombrePlaylist}
                        </h3>

                        <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                        {playlist.descripcion || "Sin descripción"}
                        </p>
                    </div>

                    <div className="mt-4 pt-2 border-t border-zinc-800/50 flex justify-between items-center text-[11px] text-zinc-500">
                        <span>{playlist.elementos?.length ?? 0} canciones</span>
                    </div>
                    </div>
                );
                })}
                </div>
            </section>
        </div>
    );
};