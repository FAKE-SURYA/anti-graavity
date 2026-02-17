# MERN Stack Music Player 🎵

This is a full-stack MERN application for playing and managing music.

## Features
- **Frontend**: React (Vite), Tailwind CSS, Glassmorphism UI.
- **Backend**: Node.js, Express, MongoDB, Multer for file uploads.
- **Audio**: HTML5 Audio API with custom controls.
- **Database**: Stores song metadata and file paths via MongoDB.

## Getting Started

### 1. Prerequisites
- Node.js installed.
- MongoDB running locally on port 27017 (or update `.env`).

### 2. Backend Setup
1.  Navigate to `server` directory:
    ```bash
    cd server
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Seed the database with sample songs (optional):
    ```bash
    node seed.js
    ```
4.  Start the server:
    ```bash
    npm start
    ```
    Alternatively, run in development mode: `npm run dev`

### 3. Frontend Setup
1.  Navigate to `client` directory:
    ```bash
    cd client
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```

## Usage
- Open `http://localhost:5173` in your browser.
- Use the **Upload** button in the sidebar to add new songs (MP3/WAV supported).
- Click on any song card to play it.
- Use the bottom player controls to seek, skip, or pause.

## Tech Stack
- **Frontend**: React, TailwindCSS, Lucide Icons, Axios.
- **Backend**: Express, Mongoose, Multer.
- **Database**: MongoDB.
