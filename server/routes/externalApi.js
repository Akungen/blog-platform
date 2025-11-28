const express = require('express');
const { getWeather, getNews, getPhotos } = require('../controllers/externalApiController');

const router = express.Router();

// GET /api/external/weather?city=London
router.get('/weather', getWeather);

// GET /api/external/news?category=technology&limit=5
router.get('/news', getNews);

// GET /api/external/photos?query=nature&count=10
router.get('/photos', getPhotos);

module.exports = router;
