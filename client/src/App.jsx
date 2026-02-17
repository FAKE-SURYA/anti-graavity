import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { Search, Music } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Player from './components/Player';
import SongCard from './components/SongCard';
import UploadModal from './components/UploadModal';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';

const API_BASE = 'http://localhost:5000/api';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  return children;
};

const MainLayout = () => {
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  const fetchSongs = async () => {
    try {
      const res = await axios.get(`${API_BASE}/songs`);
      setSongs(res.data);
    } catch (err) {
      console.error('Error fetching songs:', err);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  const handlePlaySong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  const handleNext = () => {
    if (!currentSong) return;
    const idx = songs.findIndex(s => s._id === currentSong._id);
    if (idx !== -1 && idx < songs.length - 1) {
      setCurrentSong(songs[idx + 1]);
    } else {
      setCurrentSong(songs[0]);
    }
    setIsPlaying(true);
  };

  const handlePrev = () => {
    if (!currentSong) return;
    const idx = songs.findIndex(s => s._id === currentSong._id);
    if (idx > 0) {
      setCurrentSong(songs[idx - 1]);
    } else {
      setCurrentSong(songs[songs.length - 1]);
    }
    setIsPlaying(true);
  };

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-slate-900 text-white overflow-hidden font-sans selection:bg-indigo-500/30">
      <Sidebar onUploadClick={() => setIsUploadOpen(true)} />

      <main className="flex-1 ml-0 md:ml-64 overflow-y-auto pb-32 scroll-smooth">
        <header className="sticky top-0 z-10 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold hidden md:block">Good <span className="text-indigo-400">Vibes</span> Only</h2>

          <div className="relative w-full max-w-md mx-auto md:mx-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Search for artists, songs, or albums..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800 border-none rounded-full py-3 pl-10 pr-4 text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500 transition-all shadow-inner"
            />
          </div>
        </header>

        <div className="p-6 md:p-8 max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={
              <div className="space-y-8">
                {/* Hero Section */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-12 translate-x-12 group-hover:translate-x-0 transition-transform duration-700"></div>
                  <div className="relative z-10">
                    <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">Featured</span>
                    <h2 className="text-4xl font-bold mb-2">Weekly Top Hits</h2>
                    <p className="text-white/80 mb-6 max-w-lg">Discover the most played tracks this week. Curated just for you to keep the rhythm going.</p>
                    <button className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all">
                      Play Now
                    </button>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <Music className="text-pink-500" />
                    Recently Added
                  </h3>
                  {filteredSongs.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                      {filteredSongs.map(song => (
                        <SongCard
                          key={song._id}
                          song={song}
                          onClick={handlePlaySong}
                          isCurrent={currentSong?._id === song._id}
                          isPlaying={isPlaying}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-20 bg-slate-800/20 rounded-2xl border border-dashed border-slate-700">
                      <p className="text-slate-400 text-lg">No songs found. Try uploading one!</p>
                    </div>
                  )}
                </div>
              </div>
            } />

            <Route path="/search" element={
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Search Results</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {filteredSongs.map(song => (
                    <SongCard
                      key={song._id}
                      song={song}
                      onClick={handlePlaySong}
                      isCurrent={currentSong?._id === song._id}
                      isPlaying={isPlaying}
                    />
                  ))}
                </div>
              </div>
            } />

            <Route path="/library" element={
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Your Library</h2>
                <div className="bg-slate-800/40 rounded-xl overflow-hidden backdrop-blur-sm">
                  <table className="w-full text-left">
                    <thead className="bg-slate-800/60 text-slate-400 uppercase text-xs">
                      <tr>
                        <th className="px-6 py-4 font-medium">#</th>
                        <th className="px-6 py-4 font-medium">Title</th>
                        <th className="px-6 py-4 font-medium">Artist</th>
                        <th className="px-6 py-4 font-medium text-right">Duration</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {filteredSongs.map((song, i) => (
                        <tr
                          key={song._id}
                          onClick={() => handlePlaySong(song)}
                          className={`hover:bg-slate-700/40 cursor-pointer transition-colors group ${currentSong?._id === song._id ? 'bg-indigo-500/10' : ''}`}
                        >
                          <td className="px-6 py-4 text-slate-500">{i + 1}</td>
                          <td className="px-6 py-4 font-medium text-white flex items-center gap-3">
                            <img src={song.coverImage?.startsWith('http') ? song.coverImage : `http://localhost:5000${song.coverImage}`} className="w-10 h-10 rounded-md object-cover" onError={(e) => { e.target.src = 'https://via.placeholder.com/40'; }} alt="" />
                            <span className={currentSong?._id === song._id ? 'text-indigo-400' : ''}>{song.title}</span>
                          </td>
                          <td className="px-6 py-4 text-slate-400">{song.artist}</td>
                          <td className="px-6 py-4 text-slate-500 text-right">3:42</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            } />
          </Routes>
        </div>
      </main>

      <Player
        currentSong={currentSong}
        onNext={handleNext}
        onPrev={handlePrev}
        isPlayingProp={isPlaying}
        setIsPlayingProp={setIsPlaying}
      />

      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onUploadSuccess={fetchSongs}
      />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/*" element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
