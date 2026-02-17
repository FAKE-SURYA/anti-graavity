import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Repeat, Shuffle } from 'lucide-react';

const Player = ({ currentSong, onNext, onPrev, isPlayingProp, setIsPlayingProp }) => {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);

    useEffect(() => {
        if (isPlayingProp !== undefined) {
            setIsPlaying(isPlayingProp);
        }
    }, [isPlayingProp]);

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        const newStatus = !isPlaying;
        setIsPlaying(newStatus);
        if (setIsPlayingProp) setIsPlayingProp(newStatus);
    };

    useEffect(() => {
        if (currentSong) {
            // Handle URL: if relative, prepend server URL
            const src = currentSong.url.startsWith('http')
                ? currentSong.url
                : `http://localhost:5000${currentSong.url}`;

            audioRef.current.src = src;
            audioRef.current.play()
                .then(() => {
                    setIsPlaying(true);
                    if (setIsPlayingProp) setIsPlayingProp(true);
                })
                .catch(err => console.log("Autoplay prevented:", err));
        }
    }, [currentSong]);

    const onTimeUpdate = () => {
        setCurrentTime(audioRef.current.currentTime);
        setDuration(audioRef.current.duration || 0);
    };

    const onEnded = () => {
        onNext();
    };

    const handleSeek = (e) => {
        const time = parseFloat(e.target.value);
        audioRef.current.currentTime = time;
        setCurrentTime(time);
    };

    const handleVolume = (e) => {
        const val = parseFloat(e.target.value);
        setVolume(val);
        audioRef.current.volume = val;
        setIsMuted(val === 0);
    };

    const toggleMute = () => {
        if (isMuted) {
            audioRef.current.volume = volume || 0.5;
            setIsMuted(false);
        } else {
            audioRef.current.volume = 0;
            setIsMuted(true);
        }
    };

    const formatTime = (time) => {
        if (isNaN(time)) return "0:00";
        const min = Math.floor(time / 60);
        const sec = Math.floor(time % 60);
        return `${min}:${sec < 10 ? '0' + sec : sec}`;
    };

    if (!currentSong) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 lg:left-64 bg-[#0f172a]/90 backdrop-blur-xl border-t border-slate-800 text-white p-4 h-24 z-50 flex items-center justify-between transition-all">
            <audio
                ref={audioRef}
                onTimeUpdate={onTimeUpdate}
                onEnded={onEnded}
            />

            {/* Song Info */}
            <div className="flex items-center gap-4 w-[30%] min-w-[200px]">
                <div className="w-14 h-14 rounded-lg overflow-hidden relative shadow-lg group">
                    <img
                        src={currentSong.coverImage?.startsWith('http') ? currentSong.coverImage : `http://localhost:5000${currentSong.coverImage}`}
                        alt={currentSong.title}
                        className={`w-full h-full object-cover ${isPlaying ? 'animate-pulse-slow' : ''}`}
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/150/000000/FFFFFF/?text=Music'; }}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors"></div>
                </div>
                <div className="overflow-hidden">
                    <h3 className="font-semibold text-white truncate text-base hover:text-indigo-400 transition-colors cursor-pointer">{currentSong.title}</h3>
                    <p className="text-sm text-slate-400 truncate hover:text-slate-300 cursor-pointer">{currentSong.artist}</p>
                </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col items-center flex-1 max-w-2xl px-4">
                <div className="flex items-center gap-6 mb-2">
                    <button className="text-slate-400 hover:text-white transition-colors p-2 rounded-full hover:bg-slate-800/50">
                        <Shuffle size={18} />
                    </button>
                    <button onClick={onPrev} className="text-slate-300 hover:text-white transition-all transform active:scale-95">
                        <SkipBack size={24} fill="currentColor" />
                    </button>
                    <button
                        onClick={togglePlay}
                        className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-white/10"
                    >
                        {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
                    </button>
                    <button onClick={onNext} className="text-slate-300 hover:text-white transition-all transform active:scale-95">
                        <SkipForward size={24} fill="currentColor" />
                    </button>
                    <button className="text-slate-400 hover:text-white transition-colors p-2 rounded-full hover:bg-slate-800/50">
                        <Repeat size={18} />
                    </button>
                </div>

                <div className="flex items-center gap-3 w-full group">
                    <span className="text-xs text-slate-400 font-medium w-10 text-right">{formatTime(currentTime)}</span>
                    <div className="relative flex-1 h-1.5 bg-slate-700/50 rounded-full cursor-pointer overflow-hidden group-hover:h-2 transition-all">
                        <div
                            className="absolute top-0 left-0 h-full bg-indigo-500 rounded-full"
                            style={{ width: `${(currentTime / duration) * 100}%` }}
                        ></div>
                        <input
                            type="range"
                            min="0"
                            max={duration || 0}
                            value={currentTime}
                            onChange={handleSeek}
                            className="absolute inset-0 w-full opacity-0 cursor-pointer"
                        />
                    </div>
                    <span className="text-xs text-slate-400 font-medium w-10">{formatTime(duration)}</span>
                </div>
            </div>

            {/* Volume */}
            <div className="flex items-center gap-3 w-[30%] justify-end max-w-[200px] group">
                <button onClick={toggleMute} className="text-slate-400 hover:text-white transition-colors">
                    {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolume}
                    className="w-24 h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-400"
                />
            </div>
        </div>
    );
};

export default Player;
