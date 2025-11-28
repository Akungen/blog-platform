import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { lightTheme, darkTheme } from '../../utils/themes';
import { getTranslation } from '../../utils/translations';

const RegisterForm: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const theme = isDark ? darkTheme : lightTheme;
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError(getTranslation(language, 'passwordsNotMatch'));
      return;
    }

    if (formData.password.length < 6) {
      setError(getTranslation(language, 'passwordTooShort'));
      return;
    }

    setLoading(true);

    try {
      await register({
        username: formData.username,
        email: formData.email,
        password: formData.password
      });
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ошибка при регистрации');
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
      <h2 style={{ color: theme.text }}>{getTranslation(language, 'registerTitle')}</h2>
      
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
            {getTranslation(language, 'username')}:
          </label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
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
            {getTranslation(language, 'email')}:
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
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
            name="password"
            value={formData.password}
            onChange={handleChange}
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
            {getTranslation(language, 'confirmPassword')}:
          </label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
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
            backgroundColor: loading ? theme.warning : theme.success,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '1rem'
          }}
        >
          {loading ? getTranslation(language, 'registering') : getTranslation(language, 'register')}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '1rem', color: theme.text }}>
        {getTranslation(language, 'haveAccount')} <Link to="/login" style={{ color: theme.button }}>{getTranslation(language, 'login')}</Link>
      </p>
    </div>
  );
};

export default RegisterForm;