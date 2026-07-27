import { Heart,Shuffle, SkipBack, Play, SkipForward, Repeat, Volume2 } from "lucide-react";


export  const PlayerBar = () =>{

    return(
        <footer className="h-24 bg-zinc-950 border-t border-zinc-800/80 px-4 flex items-center justify-between text-white fixed bottom-0 left-0 right-0 z-50">
        {/*Info de la canción*/}
        <div className="flex items-center gap-3 w-1/4">
            <div className="w-14 h-14 bg-zinc-800 rounded overflow-hidden flex-shrink-0 shadow-lg">
                <div className="w-full h-full bg-zinc-700 flex items-center justify-center text-zinc-500 text-xs font-semibold">
                        Cover
                </div>
            </div>
            <div className="truncate">
                <h4 className="text-sm font-semibold hover:underline cursor-pointer truncate">
                    Cancion re Loca a modo de ejemplo
                </h4>
                <p className="text-xs text-zinc-400 hover:underline cursor-pointer truncate">
                    Artista de ejemplo, como por ejemplo yo 
                </p>
            </div>    
                <button className="text-zinc-400 hover:text-white transition ml_2">
                    <Heart className="w-5 h-5"/>
                </button>
        </div>
        {/* Botones de control*/}
        <div className="flex flex-col items-center gap-2 w-2/4 max-w-xl">
            <div className="flex items-center gap-6 text-zinc-400">
                <button className="hover: text-white transition">
                    <Shuffle className=" w-4 h-4"/>
                </button>
                <button className="hover:text-white transition">
                    <SkipBack className="w-5 h-5 fill-current"/>
                </button>
                <button className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition">
                    <Play className=" w-4 h-4 fill-current ml-0.5"/>
                </button>
                <button className="hover:text-white transition">
                    <SkipForward className="w-5 h-5 fill-current" />
                </button>
                <button className="hover:text-white transition">
                    <Repeat className="w-4 h-4"/>
                </button>
            </div>        
        {/*Barra de Tiempo*/}
            <div className="w-full flex items-center gap-2 text-xs text-zinc-400">
                <span>00:00</span>
                <div className="flex-1 h-1 bg-zinc-800 rounded-full overflow-hidden cursor-pointer group">
                    <div className="w-1/3 h-full bg-white group-hover:bg-emerald-500 transition-colors"></div>
                </div>
                <span>3:30</span>
            </div>            
        </div>

        {/* Control de Volumen */}
        <div className="flex items-center justify-end gap-3 w-1/4 text-zinc-400">
            <Volume2 className="w-5 h-5 hover:text-white transition cursor-pointe"/>
            <div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden cursor-pointer group">
                <div className="w-2/3 h-full bg-white group-hover:bg-emerald-500 transition-colors"></div>
            </div>
        </div>
        </footer>
    );
};