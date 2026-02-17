import React from 'react';
import { Home, Library, Search, PlusCircle, User, Settings, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ onUploadClick }) => {
    const { user, logout } = useAuth();

    return (
        <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900 border-r border-slate-800 flex flex-col p-6 z-20 hidden md:flex">
            <div className="mb-10 flex items-center gap-3 px-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                    <span className="text-white font-bold text-lg">M</span>
                </div>
                <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 tracking-tight">
                    MuseStream
                </h1>
            </div>

            <nav className="flex-1 space-y-2">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                            ? 'bg-indigo-500/10 text-indigo-400 shadow-sm border border-indigo-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                        }`
                    }
                >
                    <Home size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="font-medium">Home</span>
                </NavLink>

                <NavLink
                    to="/library"
                    className={({ isActive }) =>
                        `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                            ? 'bg-indigo-500/10 text-indigo-400 shadow-sm border border-indigo-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                        }`
                    }
                >
                    <Library size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="font-medium">My Library</span>
                </NavLink>

                <NavLink
                    to="/search"
                    className={({ isActive }) =>
                        `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                            ? 'bg-indigo-500/10 text-indigo-400 shadow-sm border border-indigo-500/20'
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                        }`
                    }
                >
                    <Search size={20} className="group-hover:scale-110 transition-transform" />
                    <span className="font-medium">Search</span>
                </NavLink>
            </nav>

            <div className="mt-8 pt-8 border-t border-slate-800/50">
                <button
                    onClick={onUploadClick}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium py-3 rounded-xl transition-all shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 hover:-translate-y-0.5 active:translate-y-0"
                >
                    <PlusCircle size={20} />
                    <span>Upload Song</span>
                </button>
            </div>

            <div className="mt-auto flex items-center gap-3 pt-6 border-t border-slate-800/50">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                    <User size={20} className="text-slate-400" />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{user ? user.username : 'Guest'}</p>
                    <p className="text-xs text-slate-500 truncate">{user ? user.email : 'Login to save'}</p>
                </div>
                <button onClick={logout} className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white" title="Logout">
                    <LogOut size={18} />
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
