const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect('mongodb://localhost:27017/silencingCityFinal')
    .then(() => console.log("Acoustic Map Database Active"));

// Updated Schema with Coordinates
const ReadingSchema = new mongoose.Schema({
    db: Number,
    level: String,
    lat: Number,
    lng: Number,
    timestamp: { type: Date, default: Date.now }
});

const Reading = mongoose.model('Reading', ReadingSchema);

app.get('/api/map-points', async (req, res) => {
    const data = await Reading.find().sort({ timestamp: -1 }).limit(100);
    res.json(data);
});

app.post('/api/measure', async (req, res) => {
    const newReading = new Reading(req.body);
    await newReading.save();
    res.json({ success: true });
});

app.listen(5000, () => console.log("Server running on Port 5000"));