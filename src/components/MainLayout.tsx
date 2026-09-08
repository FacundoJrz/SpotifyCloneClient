import { useState } from "react";
import { Menu } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { Outlet } from "react-router-dom";
import { PlayerBar } from "./PlayerBar";

export const MainLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen flex flex-col bg-black text-white overflow-hidden">
            <div className="flex flex-1 overflow-hidden pb-24 md:pb-24">
                <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

                <main className="flex-1 overflow-y-auto bg-gradient-to-b from-zinc-800/60 to-zinc-950 rounded-none md:rounded-lg md:m-2 md:ml-0 p-3 sm:p-4 md:p-6">
                    <div className="mb-4 flex items-center justify-between md:hidden">
                        <button
                            type="button"
                            onClick={() => setIsSidebarOpen(true)}
                            className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm font-medium text-white"
                        >
                            <Menu className="h-4 w-4" />
                            Menú
                        </button>
                    </div>

                    <Outlet />
                </main>
            </div>

            <PlayerBar />
        </div>
    );
};