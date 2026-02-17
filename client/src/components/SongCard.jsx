import React from 'react';
import { Play, Pause } from 'lucide-react';

const SongCard = ({ song, onClick, isCurrent, isPlaying }) => {
    const getImageUrl = (path) => {
        if (!path) return 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&q=80';
        if (path.startsWith('http')) return path;
        return `http://localhost:5000${path}`;
    };

    return (
        <div
            onClick={() => onClick(song)}
            className={`group relative p-4 rounded-xl bg-slate-800/40 hover:bg-slate-700/60 transition-all cursor-pointer backdrop-blur-sm border border-white/5 hover:border-white/10 ${isCurrent ? 'ring-2 ring-indigo-500 bg-indigo-500/10' : ''}`}
        >
            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-slate-900 mb-4 shadow-lg group-hover:shadow-xl transition-shadow">
                <img
                    src={getImageUrl(song.coverImage)}
                    alt={song.title}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&q=80'; }}
                />
                <button
                    className={`absolute bottom-4 right-4 w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white shadow-lg shadow-indigo-500/40 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 hover:bg-indigo-400 active:scale-95 ${isCurrent ? 'translate-y-0 opacity-100' : ''}`}
                >
                    {isCurrent && isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                </button>
            </div>

            <div className="space-y-1">
                <h3 className={`font-semibold text-lg leading-tight truncate ${isCurrent ? 'text-indigo-400' : 'text-white group-hover:text-indigo-300'}`}>
                    {song.title}
                </h3>
                <p className="text-sm text-slate-400 truncate">
                    {song.artist}
                </p>
            </div>
        </div>
    );
};

export default SongCard;
