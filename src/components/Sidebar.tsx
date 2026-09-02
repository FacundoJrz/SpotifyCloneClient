import { Library, PlusSquare, LogOut, Search, Music, Trash2, Radio } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import type { PlaylistDto } from "../interfaces/playlist";
import { crearPlaylists, eliminarPlaylist, getMisPlaylists } from "../services/playlistService";
import { iniciarLoginSpotify } from "../services/spotifyAuthService";

export const Sidebar = () => {

    const location = useLocation();
    const navigate = useNavigate();
    const [playlist, setPlaylist] = useState<PlaylistDto[]>([]);
    const isActive = (path: string) => location.pathname === path;

    const cargarPlaylist = async () =>{
        try{
            const data = await getMisPlaylists();
            const playlists = Array.isArray(data) ? data : [data];

            setPlaylist(playlists);
        } catch(err){
            console.error("Error al cargar la playlist:", err);
        }
    };

    useEffect(()=>{
        cargarPlaylist()
    },[])

    const handleCrearNuevaPlaylist = async () =>{
        const nombre = prompt('Nombre de la nueva Playlist:');
        if(!nombre) return;
        try{
            await crearPlaylists({nombre, descripcion:'Creada desde SpotifyClone'});
            await cargarPlaylist();    
        }catch(err){
            alert('Error al cargar la playlist');
        }
    };

    const handleLogOut = () =>{

        localStorage.removeItem('token');
        navigate('/login')
        }

    const handleConectarSpotify = () =>{
        iniciarLoginSpotify();
    }    

    const handleEliminarPlaylist = async (playlistId: number, nombre: string, e: React.MouseEvent) =>{

        e.stopPropagation(); // detiene la propagación del evento para evitar que se elimine sin confirmación

        const confirmado = window.confirm(`Estas seguro que deseas eliminar ${nombre}?`); 
        if(!confirmado) return;
        
        try{
            await eliminarPlaylist(playlistId);
            setPlaylist((prev) => prev.filter((p) => p.id !== playlistId));// verifica con el ultimo estado guardado (prev) que las playlist pintadas tengan un id distindo a playlistId
        }catch(err){
            alert('No se pudo eliminar la playlist');
        }
    } 

    return(
        <aside className="w-64 bg-black p-6 flex flex-col justify-between h-full text-zinc-400 select-none">
            <div className="space-y-6 cursor-pointer" onClick={() =>{
                navigate('/');
            }}>
                <div className="flex items-center gap-2 text-white font-bold text-xl px-2"/>
                <span className="text-emerald-500 text-2xl font-black">Spotify</span>
                <span className="text-[10px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-mono">CLONE</span>
            </div>

            <nav className="space-y-3">
                <Link
                to="/"
                className={`flex items-center gap-4 font-semibold text-sm hover:text-white transition-colors py-1 px-2 rounded-md 
                    ${isActive('/') ? 'text-white bg-zinc-900' : ''}`}>
                <Library className=" w-6 h-6"/>                            
                    Tu Biblioteca    
                </Link>
                <Link
                to="/search"
                className="flex items-center gap-4 text-zinc-400 hover:text-white font-bold text-sm">
                <Search className="w-6 h-6"/>
                <span>Buscar</span>
                </Link>
            </nav>    

            <hr className="border-zinc-800"/>

            <div className="space-y-3">
                    <button className="flex items-center gap-4 font-semibold text-sm hover:text-white transition-colors w-full px-2 group cursor-pointer"
                            onClick={handleCrearNuevaPlaylist}>
                    <div className="bg-zinc-300 text-black p-1 rounded-sm group-hover:bg-white transition-colors">
                        <PlusSquare className="w-4 h-4"/>
                    </div>  
                        Crear nueva playlist
                    </button>
                    <ul className="space-y-2 overflow-y-auto max-h-96 pr-2">
                        {playlist?.map((playlist) => {
                            return(
                            <li key={playlist.id}
                                className="flex items-center gap-3 p-2 hover:bg-zinc-900 rounded-md cursor-pointer group transition"
                                >
                                <div className="w-10 h-10 bg-zinc-800 rounded flex items-center justify-center text-zinc-400 group-hover:text-white">
                                    <Music className="w-5 h-5" />
                                </div> 
                                <div className="overflow-hidden"
                                    onClick={() => {
                                        navigate(`/playlist/${playlist.id}`);
                                    }}>
                                    <p className="text-sm font-medium text-white truncate">{playlist.nombrePlaylist}</p>
                                    <p className="text-xs text-zinc-500">Playlist</p>
                                </div>
                                <button 
                                    onClick={(e)=> handleEliminarPlaylist(playlist.id, playlist.nombrePlaylist, e)}
                                    title="Eliminar playlist"
                                    className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-red-400 p-1 rounded transition-all duration-200"
                                    >
                                        <Trash2 className="w-4 h-4"/>
                                </button>
                            </li>
                        )})}
                    </ul>
                    <div className="mt-auto pt-4 border-t border-zinc-800 space-y-2">
                        <button onClick={handleConectarSpotify}
                        className="flex items-center gap-3 w-full p-2 bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-400 rounded-md text-sm font-medium transition border border-emerald-500/20 cursor-pointer">
                            <Radio className=" w-5 h-5" />
                            <span>Conectar Spotify</span>
                        </button>
                        <button onClick={handleLogOut}
                                className="flex items-center gap-3 w-full p-2 text-zinc-400 hover:text-red-400 hover:bg-zinc-900 rounded-md text-sm font-medium transition">
                            <LogOut className="w-5 h-5" />
                            <span>Cerrar sesión</span>
                        </button>
                    </div>
            </div>
        </aside>
    );
};