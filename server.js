// Import library
const express = require('express');
const app = express();
const cors = require('cors'); // Supaya frontend bisa request

// Import route game
const gameRoutes = require('./routes/gameRoutes');

// Middleware
app.use(express.json());  // menerima request JSON
app.use(cors());          // enable CORS agar frontend bisa akses backend

// Routes
app.use('/api', gameRoutes);  // semua endpoint game ada di /api

// Jalankan server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Backend running di http://localhost:${PORT}`);
});
