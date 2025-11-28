import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { lightTheme, darkTheme } from '../../utils/themes';
import axios from 'axios';

interface NewsArticle {
  title: string;
  description: string;
  url: string;
  urlToImage: string;
  publishedAt: string;
  source: {
    name: string;
  };
}

const NewsWidget: React.FC = () => {
  const { isDark } = useTheme();
  const theme = isDark ? darkTheme : lightTheme;
  
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/external/news?limit=3');
      console.log('News response:', response.data);
      setNews(response.data.articles || []);
    } catch (error) {
      console.error('Error fetching news:', error);
      setNews([]);
    } finally {
      setLoading(false);
    }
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
        <div style={{ color: theme.text }}>Loading news...</div>
      </div>
    );
  }

  return (
    <div style={{
      padding: '1.5rem',
      backgroundColor: theme.card,
      borderRadius: '8px',
      border: `1px solid ${theme.border}`,
      marginBottom: '1.5rem',
      boxShadow: `0 2px 4px ${theme.shadow}`
    }}>
      <h3 style={{ margin: '0 0 1rem 0', color: theme.text, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        📰 Latest Tech News
      </h3>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {news.map((article, index) => (
          <a
            key={index}
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              gap: '1rem',
              padding: '0.75rem',
              backgroundColor: theme.bgSecondary,
              borderRadius: '6px',
              textDecoration: 'none',
              color: theme.text,
              transition: 'background-color 0.2s',
              border: `1px solid ${theme.border}`
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = theme.bg;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.backgroundColor = theme.bgSecondary;
            }}
          >
            {article.urlToImage && (
              <img
                src={article.urlToImage}
                alt={article.title}
                style={{
                  width: '100px',
                  height: '100px',
                  objectFit: 'cover',
                  borderRadius: '4px',
                  flexShrink: 0
                }}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            )}
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 'bold', marginBottom: '0.25rem', fontSize: '0.95rem' }}>
                {article.title}
              </div>
              <div style={{ 
                fontSize: '0.85rem', 
                color: theme.textSecondary,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical'
              }}>
                {article.description}
              </div>
              <div style={{ 
                fontSize: '0.75rem', 
                color: theme.textSecondary,
                marginTop: '0.5rem'
              }}>
                {article.source.name} • {new Date(article.publishedAt).toLocaleDateString()}
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default NewsWidget;
