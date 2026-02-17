import React, { useState } from 'react';
import { X, UploadCloud, Music, Image, Loader2 } from 'lucide-react';
import axios from 'axios';

const UploadModal = ({ isOpen, onClose, onUploadSuccess }) => {
    const [formData, setFormData] = useState({
        title: '',
        artist: '',
        album: '',
    });
    const [file, setFile] = useState(null);
    const [cover, setCover] = useState(null);
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const data = new FormData();
        data.append('title', formData.title);
        data.append('artist', formData.artist);
        data.append('album', formData.album);
        data.append('audio', file);
        if (cover) data.append('cover', cover);

        // Get duration (optional, omitted for simplicity unless using FileReader)
        // To properly get duration, we'd need to load the audio file locally. I'll skip duration for now or calculate on server (if using ffmpeg) or just 0.

        try {
            await axios.post('http://localhost:5000/api/songs', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            onUploadSuccess();
            onClose();
            // Reset form
            setFormData({ title: '', artist: '', album: '' });
            setFile(null);
            setCover(null);
        } catch (err) {
            console.error(err);
            alert('Upload failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl p-6 relative shadow-2xl animate-scaleIn">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>

                <h2 className="text-2xl font-bold mb-6 text-white flex items-center gap-2">
                    <UploadCloud className="text-indigo-500" />
                    Upload New Song
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Title</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                                placeholder="Song Title"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Artist</label>
                            <input
                                type="text"
                                required
                                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                                placeholder="Artist Name"
                                value={formData.artist}
                                onChange={e => setFormData({ ...formData, artist: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Album</label>
                        <input
                            type="text"
                            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
                            placeholder="Album Name"
                            value={formData.album}
                            onChange={e => setFormData({ ...formData, album: e.target.value })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="relative group">
                            <input
                                type="file"
                                accept="audio/*"
                                required
                                onChange={e => setFile(e.target.files[0])}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <div className={`border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center text-center transition-colors h-32 ${file ? 'border-indigo-500 bg-indigo-500/10' : 'border-slate-700 hover:border-slate-500 hover:bg-slate-800'}`}>
                                <Music className={`mb-2 ${file ? 'text-indigo-500' : 'text-slate-400'}`} size={24} />
                                <span className="text-xs text-slate-400 truncate w-full px-2">{file ? file.name : 'Choose Audio File'}</span>
                            </div>
                        </div>

                        <div className="relative group">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={e => setCover(e.target.files[0])}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <div className={`border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center text-center transition-colors h-32 ${cover ? 'border-pink-500 bg-pink-500/10' : 'border-slate-700 hover:border-slate-500 hover:bg-slate-800'}`}>
                                <Image className={`mb-2 ${cover ? 'text-pink-500' : 'text-slate-400'}`} size={24} />
                                <span className="text-xs text-slate-400 truncate w-full px-2">{cover ? cover.name : 'Choose Cover Art'}</span>
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 rounded-lg shadow-lg shadow-indigo-500/25 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Uploading...
                            </>
                        ) : 'Upload Song'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default UploadModal;
