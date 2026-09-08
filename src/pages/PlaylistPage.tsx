
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { PlaylistDto } from "../interfaces/playlist";
import { eliminarContenidoPlaylist, getPlaylistById } from "../services/playlistService";
import { Play, Shuffle, MoreHorizontal, Clock, Music, Trash2 } from "lucide-react";
import { usePlayer } from "../context/PlayerContext";

const formatDuration = (ms:number) =>{

    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};


export const PlaylistPage = () =>{

    const { playQueue, playShuffleQueue } = usePlayer()
    const {id} = useParams<{id: string}>();   // usando desestructuración el hook obtiene el valor del Id de la playlist   
    const [playlist, setPlaylist] = useState<PlaylistDto |  null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const cargarDetalle = async ()=>{
        
        if(!id) {
            console.warn("No llegó el id en la ruta.");
            return;}
        try{
            setLoading(true);
            const data = await getPlaylistById(Number(id));
            setPlaylist(data);
        }catch(err){
            console.error('Error al cargar la playlist:', err);
            setError('No se pudo cargar la Playlist')
        }finally{
            setLoading(false);
        }
    };

    useEffect(()=>{
        cargarDetalle();
    },[id]);

    // función para manejar la eliminación de items

    const handleQuitarItem = async (contenidoId: number, e: React.MouseEvent) =>{
        e.stopPropagation();
        if(!playlist) return;
        if(contenidoId === undefined || contenidoId === null){
            console.error('handleQuitarItem: contenidoId inválido', contenidoId);

            return;
        }

        try{
            await eliminarContenidoPlaylist(playlist.id, contenidoId);
            setPlaylist((prev) =>
                prev?{
                    ...prev,
                    elementos: (prev.elementos ??[]).filter((item) => item.id !== contenidoId),
                } : null
            );
        }catch(err){
            alert('No se pudo eliminar el elemento de la playlist');
        }
    };

    if(loading){
        return <div className="p-8 text-zinc-400">Cargando Playlist...</div>;
    }

    if(error || !playlist){
        return <div className="p-8 text-red-400">{error || 'Playlist no encontrada'}</div>;
    }

    // Lista segura de elementos
    const elementos = playlist.elementos ?? [];

    // calculo de la duración total de la playlist como en spotify

    const duracionTotalMs = elementos.reduce((acc, item) => acc + (item.duracionMs || 0), 0);
    const totalMinutos = Math.floor(duracionTotalMs/60000);

    // primera portada disponible es la portada de la playlist

    const portadaPlaylist = elementos.find((el) => el.imagenUrl) ?.imagenUrl;

    return (
    <div className="flex flex-col min-h-full bg-zinc-900 text-white select-none">
      {/* Header con gradiente */}
        <div className="flex flex-col gap-4 p-4 sm:p-8 bg-gradient-to-b from-zinc-700/60 to-zinc-900/90 pt-6 sm:pt-12 sm:flex-row sm:items-end sm:gap-6">
        <div className="w-32 h-32 sm:w-52 sm:h-52 bg-zinc-800 rounded-md shadow-2xl flex items-center justify-center shrink-0 overflow-hidden mx-auto sm:mx-0">
            {portadaPlaylist ? (
            <img src={portadaPlaylist} alt={playlist.nombrePlaylist} className="w-full h-full object-cover" />
            ) : (
            <Music className="w-16 h-16 sm:w-24 sm:h-24 text-zinc-600" />
            )}
        </div>

        <div className="flex flex-col gap-2 text-center sm:text-left">
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white">Lista pública</span>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-black tracking-tight text-white my-1 sm:my-2 break-words">
                {playlist.nombrePlaylist}
            </h1>
            {playlist.descripcion && (
                <p className="text-xs sm:text-sm text-zinc-300 font-medium">{playlist.descripcion}</p>
            )}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm text-zinc-300 mt-1 sm:mt-2 font-medium">
                <span>{elementos.length} elementos</span>
                {totalMinutos > 0 && (
                <>
                    <span>•</span>
                    <span className="text-zinc-400">{totalMinutos} min aprox.</span>
                </>
                )}
            </div>
            </div>
        </div>

      {/* Barra de Acciones */}
        <div className="flex items-center gap-4 sm:gap-6 px-4 sm:px-8 py-4 sm:py-6">
            <button 
            onClick={() => {
                if (elementos.length > 0){
                    playQueue(elementos, 0);
                }
            }}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center text-black shadow-lg hover:scale-105 transition-all duration-200">
            <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-1" />
            </button>
            <button 
            onClick={() =>{
                if(elementos.length > 0){
                    playShuffleQueue(elementos)
                }
            }}
            className="text-zinc-400 hover:text-white transition">
            <Shuffle className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button className="text-zinc-400 hover:text-white transition">
            <MoreHorizontal className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
        </div>

        {/* Encabezados de la Tabla */}
        <div className="px-3 sm:px-8">
            <div className="grid grid-cols-[16px_1fr_0.7fr] sm:grid-cols-[16px_4fr_2fr_minmax(120px,1fr)] gap-2 sm:gap-4 px-2 sm:px-4 py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-400 border-b border-zinc-800/80">
            <span>#</span>
            <span>Título</span>
            <span className="hidden sm:block">Tipo</span>
            <div className="hidden sm:flex justify-end pr-8">
                <Clock className="w-4 h-4" />
            </div>
        </div>

        {/* Lista de Elementos */}
        <div className="mt-2 space-y-1">
            {elementos.map((item, index) => (
                <div
                key={item.id}
                onClick={() => playQueue(elementos, index)}
                className="group grid grid-cols-[16px_1fr_0.7fr] sm:grid-cols-[16px_4fr_2fr_minmax(120px,1fr)] gap-2 sm:gap-4 px-2 sm:px-4 py-3 rounded-md items-center text-xs sm:text-sm text-zinc-400 hover:bg-zinc-800/60 transition-colors"
                >
                {/* Número o Play en Hover */}
                <div className="relative flex items-center justify-center">
                    <span className="group-hover:opacity-0 text-zinc-400 font-medium">{index + 1}</span>
                    <button 
                    onClick={(e) =>{e.stopPropagation(); playQueue(elementos, index);}}
                    className="absolute opacity-0 group-hover:opacity-100 text-white">
                    <Play className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
                    </button>
                </div>

              {/* Portada + Título + Creador */}
                <div className="flex items-center gap-2 sm:gap-3 overflow-hidden">
                    {item.imagenUrl ? (
                    <img src={item.imagenUrl} alt={item.nombre} className="w-9 h-9 sm:w-10 sm:h-10 rounded object-cover shrink-0" />
                    ) : (
                    <div className="w-9 h-9 sm:w-10 sm:h-10 bg-zinc-800 rounded flex items-center justify-center shrink-0">
                        <Music className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-500" />
                    </div>
                    )}
                    <div className="truncate min-w-0">
                    <p className="text-white font-semibold truncate group-hover:underline cursor-pointer">
                        {item.nombre}
                    </p>
                    <p className="text-[10px] sm:text-xs text-zinc-400 truncate">{item.creador}</p>
                    </div>
                </div>

              {/* Tipo (Canción o Podcast) */}
                <span className="hidden sm:block truncate text-xs text-zinc-400">
                    <span className="px-2 py-1 rounded bg-zinc-800 text-zinc-300 font-medium">
                    {item.tipo}
                    </span>
                </span>

              {/* Duración y Eliminar */}
                <div className="flex items-center justify-end gap-2 sm:gap-4 pr-1 sm:pr-2">
                    <span className="text-[10px] sm:text-sm">{formatDuration(item.duracionMs)}</span>
                    <button
                    onClick={(e) => handleQuitarItem(item.id, e)}
                    title="Quitar de esta playlist"
                    className="opacity-0 group-hover:opacity-100 text-zinc-400 hover:text-red-400 transition"
                    >
                    <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                    </button>
                </div>
                </div>
            ))}

            {elementos.length === 0 && (
                <div className="py-12 text-center text-zinc-500 text-sm">
                Esta playlist aún está vacía. ¡Busca canciones o podcasts y agrégalos!
                </div>
            )}
            </div>
        </div>
        </div>
    );


};