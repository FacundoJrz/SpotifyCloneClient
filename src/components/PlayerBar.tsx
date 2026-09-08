import { Heart, Shuffle, SkipBack, Play, Pause, SkipForward, Repeat, Volume2, VolumeX } from "lucide-react";
import { usePlayer } from "../context/PlayerContext";

const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds === 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

export const PlayerBar = () => {
  // 💡 Nota: Usamos 'duration' en lugar de 'durationTime' para coincidir con la interfaz del context
        const { currentTrack, isPlaying, togglePlay, currentTime, durationTime, seek, volume, setVolume, nextTrack, previousTrack } = usePlayer();

  // Cálculo de porcentajes para rellenar las barras de forma dinámica
        const progressPercent = durationTime > 0 ? (currentTime / durationTime) * 100 : 0;
        const volumePercent = volume * 100;

    return (
    <footer className="h-20 sm:h-24 bg-zinc-950 border-t border-zinc-800/80 px-2 sm:px-4 flex items-center justify-between text-white fixed bottom-0 left-0 right-0 z-50 select-none">
        
        {/* Info de la canción */}
        <div className="flex items-center gap-2 sm:gap-3 w-1/3 sm:w-1/4 min-w-0">
            <div className="w-11 h-11 sm:w-14 sm:h-14 bg-zinc-800 rounded overflow-hidden flex-shrink-0 shadow-lg">
            {currentTrack?.imagenUrl ? (
                <img
                src={currentTrack.imagenUrl}
                alt={currentTrack.nombre}
                className="w-full h-full object-cover"
                />
            ) : (
                <div className="w-full h-full bg-zinc-800 flex items-center justify-center text-zinc-500 text-xs font-semibold">
                Cover
                </div>
            )}
            </div>
            <div className="truncate min-w-0">
            <h4 className="text-xs sm:text-sm font-semibold hover:underline cursor-pointer truncate">
                {currentTrack ? currentTrack.nombre : 'Sin canción'}
            </h4>
            <p className="text-[10px] sm:text-xs text-zinc-400 hover:underline cursor-pointer truncate">
                {currentTrack ? currentTrack.creador : 'Selecciona una canción'}
            </p>
            </div>
            {currentTrack && (
            <button className="hidden sm:inline-flex text-zinc-400 hover:text-white transition ml-2">
                <Heart className="w-5 h-5" />
            </button>
            )}
        </div>

      {/* Botones de control */}
        <div className="flex flex-col items-center gap-1.5 sm:gap-2 flex-1 max-w-xl min-w-0">
            <div className="flex items-center gap-3 sm:gap-6 text-zinc-400">
            <button className="hidden sm:inline-flex hover:text-white transition">
                <Shuffle className="w-4 h-4" />
            </button>
            <button onClick={previousTrack} className="hover:text-white transition">
                <SkipBack className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            </button>

          {/* Botón dinámico Play / Pause */}
            <button
                onClick={togglePlay}
                disabled={!currentTrack}
                className="w-8 h-8 sm:w-8 sm:h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition disabled:opacity-50 disabled:hover:scale-100"
            >
                {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
                ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
            </button>

            <button onClick={nextTrack} className="hover:text-white transition">
                <SkipForward className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
            </button>
            <button className="hidden sm:inline-flex hover:text-white transition">
                <Repeat className="w-4 h-4" />
            </button>
        </div>

        {/* Barra de Tiempo interactiva */}
        <div className="w-full flex items-center gap-2 text-[10px] sm:text-xs text-zinc-400">
            <span>{formatTime(currentTime)}</span>
            <div className="relative flex-1 h-1 bg-zinc-800 rounded-full group flex items-center">
            <div
                style={{ width: `${progressPercent}%` }}
                className="h-full bg-white group-hover:bg-emerald-500 rounded-full transition-colors"
            />
            <input
                type="range"
                min={0}
                max={durationTime || 100}
                value={currentTime}
                onChange={(e) => seek(Number(e.target.value))}
                disabled={!currentTrack}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
            />
            </div>
            <span>{formatTime(durationTime)}</span>
            </div>
        </div>

      {/* Control de Volumen interactivo */}
        <div className="hidden sm:flex items-center justify-end gap-3 w-1/4 text-zinc-400">
            <button onClick={() => setVolume(volume === 0 ? 0.7 : 0)}>
            {volume === 0 ? (
                <VolumeX className="w-5 h-5 text-zinc-400 hover:text-white transition cursor-pointer" />
            ) : (
                <Volume2 className="w-5 h-5 hover:text-white transition cursor-pointer" />
            )}
        </button>
        <div className="relative w-24 h-1 bg-zinc-800 rounded-full group flex items-center">
            <div
                style={{ width: `${volumePercent}%` }}
                className="h-full bg-white group-hover:bg-emerald-500 rounded-full transition-colors"
            />
        <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        </div>
    </div>

    </footer>
        );
    };