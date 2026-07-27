import { Sidebar } from "./Sidebar";
import { Outlet } from "react-router-dom";
import { PlayerBar } from "./PlayerBar";

export const MainLayout = () =>{
    return(
        <div className="h-screen flex flex-col bg-black text-white overflow-hidden">
            <div className="flex flex-1 overflow-hidden pb-24">
                <Sidebar />
                <main className="flex-1 overflow-y-auto bg-gradient-to-b from-zinc-800/60 to-zinc-950 rounded-lg m-2 ml-0 p-6">
                    <Outlet />
                </main>
            </div>    
                <PlayerBar />
        </div>
    );
};