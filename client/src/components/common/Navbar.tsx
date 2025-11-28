import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage, Language } from '../../context/LanguageContext';
import { lightTheme, darkTheme } from '../../utils/themes';
import { getTranslation } from '../../utils/translations';

const Navbar: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const theme = isDark ? darkTheme : lightTheme;

  const isMobile = window.innerWidth <= 768;

  return (
    <nav style={{ 
      padding: isMobile ? '0.75rem' : '1rem', 
      backgroundColor: theme.bgSecondary, 
      borderBottom: `1px solid ${theme.border}`,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: isMobile ? 'wrap' : 'nowrap',
      gap: isMobile ? '0.5rem' : '0'
    }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#007bff', fontSize: isMobile ? '1.2rem' : '1.5rem' }}>
        {getTranslation(language, 'blogTitle')}
      </Link>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '0.5rem' : '1.5rem', flexWrap: isMobile ? 'wrap' : 'nowrap' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          {(['en', 'ru'] as Language[]).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              style={{
                padding: isMobile ? '0.3rem 0.6rem' : '0.4rem 0.8rem',
                backgroundColor: language === lang ? theme.button : theme.bgSecondary,
                color: language === lang ? 'white' : theme.text,
                border: `1px solid ${theme.border}`,
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: isMobile ? '0.8rem' : '0.9rem',
                fontWeight: language === lang ? 'bold' : 'normal'
              }}
            >
              {lang.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          onClick={toggleTheme}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: theme.bgSecondary,
            color: theme.text,
            border: `1px solid ${theme.border}`,
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1.2rem'
          }}
          title={isDark ? 'Light theme' : 'Dark theme'}
        >
          {isDark ? '☀️' : '🌙'}
        </button>

        <div style={{ width: isMobile ? '100%' : 'auto' }}>
          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '0.5rem' : '1rem', flexWrap: isMobile ? 'wrap' : 'nowrap' }}>
              {!isMobile && (
                <span style={{ color: theme.text }}>
                  {getTranslation(language, 'welcome')} {user?.username}!
                </span>
              )}
              <Link to="/create-post" style={{ textDecoration: 'none', color: '#28a745', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                {getTranslation(language, 'newPost')}
              </Link>
              <button 
                onClick={logout}
                style={{
                  padding: isMobile ? '0.4rem 0.8rem' : '0.5rem 1rem',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: isMobile ? '0.9rem' : '1rem'
                }}
              >
                {getTranslation(language, 'logout')}
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', gap: isMobile ? '0.5rem' : '1rem' }}>
              <Link to="/login" style={{ textDecoration: 'none', color: '#007bff', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                {getTranslation(language, 'login')}
              </Link>
              <Link to="/register" style={{ textDecoration: 'none', color: '#28a745', fontSize: isMobile ? '0.9rem' : '1rem' }}>
                {getTranslation(language, 'registerNav')}
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;