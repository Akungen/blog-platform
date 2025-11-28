import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { lightTheme, darkTheme } from '../../utils/themes';
import { getTranslation } from '../../utils/translations';

const LoginForm: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const theme = isDark ? darkTheme : lightTheme;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login({ email, password });
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || getTranslation(language, 'errorLoading'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      maxWidth: '400px', 
      margin: '2rem auto', 
      padding: '2rem',
      border: `1px solid ${theme.border}`,
      borderRadius: '8px',
      backgroundColor: theme.card,
      color: theme.text
    }}>
      <h2 style={{ color: theme.text }}>{getTranslation(language, 'loginTitle')}</h2>
      
      {error && (
        <div style={{ 
          color: '#ff6b6b', 
          backgroundColor: isDark ? '#3d1f1f' : '#ffe6e6',
          padding: '0.5rem',
          borderRadius: '4px',
          marginBottom: '1rem'
        }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: theme.text }}>
            {getTranslation(language, 'email')}:
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${theme.inputBorder}`,
              borderRadius: '4px',
              boxSizing: 'border-box',
              backgroundColor: theme.input,
              color: theme.text
            }}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: theme.text }}>
            {getTranslation(language, 'password')}:
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '0.5rem',
              border: `1px solid ${theme.inputBorder}`,
              borderRadius: '4px',
              boxSizing: 'border-box',
              backgroundColor: theme.input,
              color: theme.text
            }}
          />
        </div>

        <button 
          type="submit" 
          disabled={loading}
          style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: loading ? theme.warning : theme.button,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '1rem'
          }}
        >
          {loading ? getTranslation(language, 'signingIn') : getTranslation(language, 'signIn')}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '1rem', color: theme.text }}>
        {getTranslation(language, 'noAccount')} <Link to="/register" style={{ color: theme.button }}>{getTranslation(language, 'register')}</Link>
      </p>
    </div>
  );
};

export default LoginForm;