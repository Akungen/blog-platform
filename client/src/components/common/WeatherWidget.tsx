import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { lightTheme, darkTheme } from '../../utils/themes';
import axios from 'axios';

interface WeatherData {
  city: string;
  temperature: number;
  description: string;
  humidity: number;
  windSpeed: number | string;
  icon: string;
}

const WeatherWidget: React.FC = () => {
  const { isDark } = useTheme();
  const theme = isDark ? darkTheme : lightTheme;
  
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('London');

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const fetchWeather = async (cityName: string) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/external/weather?city=${cityName}`);
      setWeather(response.data);
    } catch (error) {
      console.error('Error fetching weather:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCityChange = (e: React.FormEvent) => {
    e.preventDefault();
    fetchWeather(city);
  };

  if (loading) {
    return (
      <div style={{
        padding: '1.5rem',
        backgroundColor: theme.card,
        borderRadius: '8px',
        border: `1px solid ${theme.border}`,
        marginBottom: '1.5rem'
      }}>
        <div style={{ color: theme.text }}>Loading weather...</div>
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div style={{
      padding: '1.5rem',
      backgroundColor: theme.card,
      borderRadius: '8px',
      border: `1px solid ${theme.border}`,
      marginBottom: '1.5rem',
      boxShadow: `0 2px 4px ${theme.shadow}`,
      overflow: 'hidden'
    }}>
      <h3 style={{ margin: '0 0 1rem 0', color: theme.text, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        🌤️ Weather
      </h3>
      
      <form onSubmit={handleCityChange} style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="City..."
          style={{
            flex: 1,
            minWidth: 0,
            padding: '0.5rem',
            border: `1px solid ${theme.inputBorder}`,
            borderRadius: '4px',
            backgroundColor: theme.input,
            color: theme.text,
            fontSize: '0.9rem'
          }}
        />
        <button
          type="submit"
          style={{
            padding: '0.5rem 0.75rem',
            backgroundColor: theme.button,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            flexShrink: 0
          }}
        >
          🔍
        </button>
      </form>

      <div>
        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: theme.text, marginBottom: '0.5rem' }}>
          {weather.city}
        </div>
        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: theme.text, marginBottom: '0.5rem' }}>
          {weather.temperature}°C
        </div>
        <div style={{ color: theme.textSecondary, textTransform: 'capitalize', marginBottom: '1rem' }}>
          {weather.description}
        </div>
        <div style={{ color: theme.textSecondary, fontSize: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <div>💧 Humidity: {weather.humidity}%</div>
          <div>💨 Wind: {weather.windSpeed} m/s</div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
