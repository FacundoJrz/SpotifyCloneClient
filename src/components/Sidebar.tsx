import { Library, PlusSquare, Heart } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export const Sidebar = () => {

    const location = useLocation();

    const isActive = (path: string) => location.pathname ===path;

    return(
        <aside className="w-64 bg-black p-6 flex flex-col justify-between h-full text-zinc-400 select-none">
            <div className="space-y-6">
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
            </nav>    

            <hr className="border-zinc-800"/>

            <div className="space-y-3">
                    <button className="flex items-centergap-4 font-semibold text-sm hover:text-white transition-colors w-full px-2 group">
                    <div className="bg-zinc-300 text-black p-1 rounded-sm group-hover:bg-white transition-colors">
                        <PlusSquare className="w-4 h-4"/>
                    </div>  
                        Crear nueva Lista
                    </button>
                    <button className="flex items-center gap-4 font-semibold text-sm hover:text-white transition-colors w-full px-2 group">
                        <div className="bg-gradient-to-br from-indigo-600 to-emerald-400 text-white p-1 rounded-sm opacity-80 group-hover:opacity-100 transition-opacity">
                            <Heart className="w-4 h-4 fill-current"/>
                        </div>
                        Tus Playlist
                    </button>
            </div>
        </aside>
    );
};