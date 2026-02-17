const mongoose = require('mongoose');
const Song = require('./models/Song');
const dotenv = require('dotenv');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/music-player';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected for Seeding'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

const songs = [
    {
        title: 'SoundHelix Song 1',
        artist: 'SoundHelix',
        album: 'Demo Album',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
        coverImage: 'https://picsum.photos/id/10/200/200',
        duration: 372
    },
    {
        title: 'SoundHelix Song 2',
        artist: 'SoundHelix',
        album: 'Demo Album',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        coverImage: 'https://picsum.photos/id/11/200/200',
        duration: 425
    },
    {
        title: 'SoundHelix Song 3',
        artist: 'SoundHelix',
        album: 'Demo Album',
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        coverImage: 'https://picsum.photos/id/12/200/200',
        duration: 350
    }
];

const seedDB = async () => {
    try {
        await Song.deleteMany({});
        await Song.insertMany(songs);
        console.log('✅ Database Seeded Successfully');
    } catch (err) {
        console.error('❌ Error Seeding Database:', err);
    } finally {
        mongoose.disconnect();
    }
};

seedDB();
