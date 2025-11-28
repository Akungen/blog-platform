const axios = require('axios');

// Weather API (OpenWeatherMap)
const getWeather = async (req, res) => {
  try {
    const { city = 'London' } = req.query;
    
    const apiKey = process.env.OPENWEATHER_API_KEY || 'demo';
    
    // Return data if no API key or 'demo'
    if (apiKey === 'demo') {
      return res.json({
        city: city,
        temperature: Math.floor(Math.random() * 30) + 5,
        description: ['Sunny', 'Cloudy', 'Rainy', 'Partly cloudy'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * 50) + 40,
        windSpeed: (Math.random() * 10 + 2).toFixed(1),
        icon: '01d'
      });
    }

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
      const response = await axios.get(url);
      
      res.json({
        city: response.data.name,
        temperature: Math.round(response.data.main.temp),
        description: response.data.weather[0].description,
        humidity: response.data.main.humidity,
        windSpeed: response.data.wind.speed,
        icon: response.data.weather[0].icon
      });
    } catch (apiError) {
      // Fallback if API fails
      console.error('❌ Error fetching weather:', apiError.message);
      res.json({
        city: city,
        temperature: Math.floor(Math.random() * 30) + 5,
        description: ['Sunny', 'Cloudy', 'Rainy', 'Partly cloudy'][Math.floor(Math.random() * 4)],
        humidity: Math.floor(Math.random() * 50) + 40,
        windSpeed: (Math.random() * 10 + 2).toFixed(1),
        icon: '01d'
      });
    }
  } catch (error) {
    console.error('❌ Error in weather controller:', error.message);
    res.status(500).json({ message: 'Error fetching weather data' });
  }
};

// News API
const getNews = async (req, res) => {
  try {
    const { category = 'technology', limit = 5 } = req.query;
    
    const apiKey = process.env.NEWS_API_KEY || 'demo';
    
    // For demo purposes, return mock data if no API key
    if (apiKey === 'demo') {
      const mockNews = [
        {
          title: 'Breaking: New JavaScript Framework Released',
          description: 'The latest framework promises to revolutionize web development with its innovative approach to state management and rendering.',
          url: 'https://example.com/news/1',
          urlToImage: 'https://picsum.photos/400/200?random=1',
          publishedAt: new Date().toISOString(),
          source: { name: 'Tech News' }
        },
        {
          title: 'AI Breakthrough in Natural Language Processing',
          description: 'Researchers announce major advancement in AI language models that could change how we interact with computers.',
          url: 'https://example.com/news/2',
          urlToImage: 'https://picsum.photos/400/200?random=2',
          publishedAt: new Date(Date.now() - 3600000).toISOString(),
          source: { name: 'Science Daily' }
        },
        {
          title: 'Cloud Computing Trends for 2025',
          description: 'Industry experts share insights on the future of cloud infrastructure and emerging technologies.',
          url: 'https://example.com/news/3',
          urlToImage: 'https://picsum.photos/400/200?random=3',
          publishedAt: new Date(Date.now() - 7200000).toISOString(),
          source: { name: 'Cloud Insider' }
        },
        {
          title: 'Cybersecurity Updates: New Threats Emerge',
          description: 'Security professionals warn about new vulnerabilities affecting major platforms.',
          url: 'https://example.com/news/4',
          urlToImage: 'https://picsum.photos/400/200?random=4',
          publishedAt: new Date(Date.now() - 10800000).toISOString(),
          source: { name: 'Security Weekly' }
        }
      ];
      
      console.log('📰 Sending mock news data:', mockNews.length, 'articles');
      
      return res.json({
        articles: mockNews.slice(0, parseInt(limit)),
        totalResults: mockNews.length
      });
    }

    const url = `https://newsapi.org/v2/top-headlines?category=${category}&pageSize=${limit}&apiKey=${apiKey}`;
    const response = await axios.get(url);
    
    res.json({
      articles: response.data.articles,
      totalResults: response.data.totalResults
    });
  } catch (error) {
    console.error('❌ Error fetching news:', error.message);
    res.status(500).json({ message: 'Error fetching news data' });
  }
};

// Unsplash API
const getPhotos = async (req, res) => {
  try {
    const { query = 'nature', count = 10 } = req.query;
    
    const apiKey = process.env.UNSPLASH_ACCESS_KEY || 'demo';
    
    // For demo purposes, return mock data if no API key
    if (apiKey === 'demo') {
      const mockPhotos = Array.from({ length: parseInt(count) }, (_, i) => ({
        id: `photo-${i + 1}`,
        urls: {
          small: `https://picsum.photos/400/300?random=${i + 1}`,
          regular: `https://picsum.photos/800/600?random=${i + 1}`,
          full: `https://picsum.photos/1200/900?random=${i + 1}`
        },
        alt_description: `${query} photo ${i + 1}`,
        user: {
          name: `Photographer ${i + 1}`,
          username: `user${i + 1}`
        },
        description: `Beautiful ${query} image`
      }));
      
      return res.json({
        photos: mockPhotos,
        total: mockPhotos.length
      });
    }

    const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=${count}&client_id=${apiKey}`;
    const response = await axios.get(url);
    
    res.json({
      photos: response.data.results,
      total: response.data.total
    });
  } catch (error) {
    console.error('❌ Error fetching photos:', error.message);
    res.status(500).json({ message: 'Error fetching photos data' });
  }
};

module.exports = {
  getWeather,
  getNews,
  getPhotos
};
