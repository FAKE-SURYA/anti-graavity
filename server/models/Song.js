const mongoose = require('mongoose');

const songSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  artist: {
    type: String,
    required: true,
  },
  album: {
    type: String,
  },
  url: {
    type: String,
    required: true, // Should be the relative path to the file, e.g., '/uploads/audio/song.mp3'
  },
  coverImage: {
    type: String, // Path to cover image
    default: '/default-cover.png'
  },
  duration: {
    type: Number, // in seconds
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('Song', songSchema);
