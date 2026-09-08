import type { ContenidoAudioDto } from "../interfaces/contenidoAudio"; 
import { useEffect, useState } from "react";
import { buscarContenido } from "../services/contenidoAudioServices";
import { Loader, Music, Play, Radio, Search } from "lucide-react";
import type { PlaylistDto } from "../interfaces/playlist";
import { agregarContenidoPlaylist, getMisPlaylists } from "../services/playlistService";
import { usePlayer } from "../context/PlayerContext";


// Función para convertir de ms a MM:SS
const formatDuration = (ms: number) => {
    if (!ms) return '--:--';

    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60; 
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

export const SearchPage = () => {
    const [query, setQuery] = useState('');
    const [result, setResult] = useState<ContenidoAudioDto[]>([]); 
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [userPlaylists, setUserPlaylists] = useState<PlaylistDto[]>([]);
    const { playTrack } = usePlayer();

    useEffect(() => {
        getMisPlaylists().then((playlists) => setUserPlaylists(playlists)).catch(console.error);        
    }, []);

    const handlerAgregarAPlaylist = async (playlistId: number, contenido: ContenidoAudioDto) => {
        try {
            await agregarContenidoPlaylist(playlistId, { 
                id: contenido.id,
                spotifyId: contenido.spotifyId,
                tipo: contenido.tipo,
                nombre: contenido.nombre,
                creador: contenido.creador,
                imagenUrl: contenido.imagenUrl,
                duracionMs: contenido.duracionMs,
                previewUrl: contenido.previewUrl ?? undefined,});
            alert('¡Agregado a la playlist con éxito!');
        } catch (err) {
            alert('No se pudo agregar a la playlist');
        }
    };

    // búsqueda con debounce
    useEffect(() => {
        if (!query.trim()) {
            setResult([]);
            return;
        } 

        const timer = setTimeout(async () => {
            setLoading(true);
            setError(null);
            try {
                const data = await buscarContenido(query);
                setResult(data);
            } catch (err) {
                console.error('Error al buscar contenido:', err);
                setError('Ocurrió un error al realizar la búsqueda');
            } finally {
                setLoading(false);
            }
        }, 400);

        return () => clearTimeout(timer);
    }, [query]);

    return (
        <div className="space-y-6">
            {/* Barra de búsqueda */}
            <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400"/>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="¿Qué quieres escuchar?"
                    className="w-full bg-zinc-800 text-white pl-12 pr-4 py-3 rounded-full border border-transparent focus:border-zinc-600 focus:outline-none text-sm placeholder-zinc-400 font-medium"
                />
            </div>

            {/* Rueda de carga */}
            {loading && (
                <div className="flex items-center gap-2 text-zinc-400 text-sm">
                    <Loader className="w-4 h-4 animate-spin text-emerald-500" />
                    <span>Buscando en Spotify...</span>
                </div>
            )}

            {/* Error */}
            {error && <p className="text-red-400 text-sm">{error}</p>}

            {/* Resultados */}
            {result.length > 0 && (
                <section className="space-y-4">
                    <h2 className="text-xl font-bold text-white tracking-tight">
                        Resultados de la búsqueda
                    </h2>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {result.map((item, index) => (
                            <div
                                key={item.id || `${item.id}-${index}`}
                                className="group relative bg-zinc-900/40 hover:bg-zinc-800/60 p-4 rounded-md transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    {/* Imagen de portada */}
                                    <div className="relative mb-3 aspect-square rounded-md overflow-hidden bg-zinc-800 shadow-md">
                                        {item.imagenUrl ? (
                                            <img 
                                                src={item.imagenUrl}
                                                alt={item.nombre}
                                                className="w-full h-full object-cover"
                                            />   
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-zinc-600">
                                                <Music className="w-12 h-12"/> 
                                            </div>
                                        )}

                                        {/* Icono y Tipo de contenido */}
                                        <span className="absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/70 text-white backdrop-blur-sm flex items-center gap-1">
                                            {item.tipo === 'Podcast' ? (
                                                <Radio className="w-3 h-3 text-emerald-400"/>
                                            ) : (
                                                <Music className="w-3 h-3 text-indigo-400"/>
                                            )}
                                            {item.tipo}
                                        </span>

                                        {/* Botón Flotante de play */}
                                        <button 
                                        type="button"
                                        onClick={(e) =>{
                                            e.stopPropagation();
                                            playTrack(item);
                                        }}
                                        className="absolute right-2 bottom-2 w-11 h-11 rounded-full bg-emerald-500 text-black flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105 hover:bg-emerald-400">
                                            <Play className="w-5 h-5 fill-current ml-0.5"/>
                                        </button>
                                    </div>

                                    {/* Título y Creador */}
                                    <h3 className="font-bold text-white text-sm truncate">
                                        {item.nombre}
                                    </h3>
                                    <p className="text-xs text-zinc-400 mt-1 truncate">
                                        {item.creador}
                                    </p>
                                </div>

                                {/* Zona inferior: Duración y Menú desplegable para agregar a Playlist */}
                                <div className="mt-3 pt-2 border-t border-zinc-800/60 space-y-2">
                                    {item.tipo === 'Cancion' && (
                                        <span className="text-[11px] text-zinc-500 block">
                                            {formatDuration(item.duracionMs)}
                                        </span>
                                    )}

                                    {/* Desplegable de selección de Playlist */}
                                    <div onClick={(e) => e.stopPropagation()}>
                                        <select
                                            defaultValue=""
                                            onChange={(e) => {
                                                if (e.target.value) {
                                                    handlerAgregarAPlaylist(Number(e.target.value), item);
                                                    e.target.value = ''; // Resetear la selección
                                                }
                                            }}
                                            className="w-full bg-zinc-800/80 text-zinc-300 text-[11px] rounded px-2 py-1 outline-none border border-zinc-700/50 hover:border-emerald-500 focus:border-emerald-500 transition-colors cursor-pointer"
                                        >
                                            <option value="" disabled>
                                                + Añadir a Playlist
                                            </option>
                                            {userPlaylists.map((pl) => (
                                                <option key={pl.id} value={pl.id} className="bg-zinc-900 text-white">
                                                    {pl.nombrePlaylist}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Estado vacío, antes de la búsqueda */}
            {!query && (
                <div className="text-center py-16 text-zinc-500 space-y-2">
                    <Search className="w-12 h-12 mx-auto stroke-1" />
                    <p className="text-base font-medium">
                        Busca tus canciones o podcasts favoritos
                    </p>
                    <p className="text-xs text-zinc-600">
                        Escribe un artista, tema o podcast en la barra de búsqueda
                    </p>
                </div>
            )} 
        </div>
    );
};