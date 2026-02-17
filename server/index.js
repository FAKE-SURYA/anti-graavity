const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/music-player';

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB
mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Multer Storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        let uploadPath = 'uploads/';
        if (file.mimetype.startsWith('audio')) {
            uploadPath += 'audio/';
        } else if (file.mimetype.startsWith('image')) {
            uploadPath += 'images/';
        }
        // Create directory if not exists: handled by user/script separately ideally, or fs.mkdirSync
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

const Song = require('./models/Song');

// Routes

const authRoute = require('./routes/auth');
app.use('/api/auth', authRoute);

// 1. Get all songs
app.get('/api/songs', async (req, res) => {
    try {
        const songs = await Song.find().sort({ createdAt: -1 });
        res.json(songs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. Upload a new song
// Expects form-data with 'audio' file, optional 'cover' file, 'title', 'artist', 'album'
app.post('/api/songs', upload.fields([{ name: 'audio', maxCount: 1 }, { name: 'cover', maxCount: 1 }]), async (req, res) => {
    try {
        const { title, artist, album, duration } = req.body;

        if (!req.files || !req.files.audio) {
            return res.status(400).json({ message: 'Audio file is required' });
        }

        const audioFile = req.files.audio[0];
        const coverFile = req.files.cover ? req.files.cover[0] : null;

        const newSong = new Song({
            title,
            artist,
            album,
            url: `/uploads/audio/${audioFile.filename}`,
            coverImage: coverFile ? `/uploads/images/${coverFile.filename}` : undefined,
            duration: duration ? Number(duration) : 0
        });

        await newSong.save();
        res.status(201).json(newSong);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error uploading song' });
    }
});

// 3. Delete a song
app.delete('/api/songs/:id', async (req, res) => {
    try {
        await Song.findByIdAndDelete(req.params.id);
        res.json({ message: 'Song deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
