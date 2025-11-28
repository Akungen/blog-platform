import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { lightTheme, darkTheme } from '../../utils/themes';
import { getTranslation } from '../../utils/translations';
import { postsAPI } from '../../services/api';

const CreatePostForm: React.FC = () => {
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const theme = isDark ? darkTheme : lightTheme;
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    tags: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const tagsArray = formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag);
      
      await postsAPI.createPost({
        title: formData.title,
        content: formData.content,
        tags: tagsArray
      });
      
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || getTranslation(language, 'errorCreating'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      maxWidth: '600px', 
      margin: '2rem auto', 
      padding: '2rem',
      backgroundColor: theme.card,
      borderRadius: '8px',
      border: `1px solid ${theme.border}`,
      color: theme.text
    }}>
      <h1 style={{ color: theme.text }}>{getTranslation(language, 'createPost')}</h1>
      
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
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: theme.text }}>
            {getTranslation(language, 'title')}:
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            placeholder={getTranslation(language, 'postTitle')}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: `1px solid ${theme.inputBorder}`,
              borderRadius: '4px',
              boxSizing: 'border-box',
              fontSize: '1rem',
              backgroundColor: theme.input,
              color: theme.text
            }}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: theme.text }}>
            {getTranslation(language, 'content')}:
          </label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            rows={10}
            placeholder={getTranslation(language, 'postContent')}
            style={{
              width: '100%',
              padding: '0.75rem',
              border: `1px solid ${theme.inputBorder}`,
              borderRadius: '4px',
              boxSizing: 'border-box',
              fontSize: '1rem',
              resize: 'vertical',
              fontFamily: 'inherit',
              backgroundColor: theme.input,
              color: theme.text
            }}
          />
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: theme.text }}>
            {getTranslation(language, 'tagsLabel')}:
          </label>
          <input
            type="text"
            name="tags"
            value={formData.tags}
            onChange={handleChange}
            placeholder="blog, development, programming..."
            style={{
              width: '100%',
              padding: '0.75rem',
              border: `1px solid ${theme.inputBorder}`,
              borderRadius: '4px',
              boxSizing: 'border-box',
              fontSize: '1rem',
              backgroundColor: theme.input,
              color: theme.text
            }}
          />
          <small style={{ color: theme.textSecondary }}>
            {getTranslation(language, 'tagsHelp')}
          </small>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button 
            type="button"
            onClick={() => navigate('/')}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: theme.warning,
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            {getTranslation(language, 'cancel')}
          </button>
          
          <button 
            type="submit" 
            disabled={loading}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: loading ? theme.warning : theme.success,
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontSize: '1rem',
              flex: 1
            }}
          >
            {loading ? getTranslation(language, 'publishing') : getTranslation(language, 'publishPost')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePostForm;