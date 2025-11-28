import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { lightTheme, darkTheme } from '../../utils/themes';
import { getTranslation } from '../../utils/translations';
import { Post } from '../../types';
import { postsAPI } from '../../services/api';
import SEOHelmet from '../common/SEOHelmet';
import { sanitizeHtml } from '../../utils/sanitize';

const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const theme = isDark ? darkTheme : lightTheme;
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) {
        setError(getTranslation(language, 'postNotFound'));
        setLoading(false);
        return;
      }

      try {
        const response = await postsAPI.getPostById(id);
        setPost(response.post);
      } catch (err: any) {
        setError(getTranslation(language, 'errorLoadingPost'));
        console.error('Error fetching post:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(getTranslation(language, 'deleteConfirm'))) {
      return;
    }

    setDeleting(true);
    try {
      await postsAPI.deletePost(id!);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || getTranslation(language, 'errorDeleting'));
      setDeleting(false);
    }
  };

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: theme.text }}>Loading...</div>;
  }

  if (error) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ color: '#dc3545', marginBottom: '1rem' }}>{error}</div>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: theme.button,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          ← {getTranslation(language, 'backHome')}
        </button>
      </div>
    );
  }

  if (!post) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ color: theme.textSecondary, marginBottom: '1rem' }}>
          {getTranslation(language, 'postNotFound')}
        </div>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: theme.button,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          ← {getTranslation(language, 'backHome')}
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <SEOHelmet 
        title={`${post.title} | Blog Platform`}
        description={post.content.substring(0, 160)}
        ogTitle={post.title}
        ogDescription={post.content.substring(0, 200)}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '0.5rem 1rem',
            backgroundColor: theme.warning,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          ← {getTranslation(language, 'backHome')}
        </button>

        {user && post && (
          <>
            {String(user.id) === String(post.author._id || post.author.id) && (
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => navigate(`/edit-post/${id}`)}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: theme.success,
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  ✏️ {getTranslation(language, 'edit')}
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deleting}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: deleting ? theme.warning : theme.danger,
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: deleting ? 'not-allowed' : 'pointer',
                    fontSize: '0.9rem'
                  }}
                >
                  {deleting ? '⏳ Deleting...' : `🗑️ ${getTranslation(language, 'delete')}`}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <article style={{
        border: `1px solid ${theme.border}`,
        borderRadius: '8px',
        padding: '2rem',
        backgroundColor: theme.card,
        boxShadow: `0 2px 4px ${theme.shadow}`,
        color: theme.text
      }}>
        <h1 style={{ margin: '0 0 1rem 0', color: theme.text }}>
          {post.title}
        </h1>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '2rem',
          fontSize: '0.95rem',
          color: theme.textSecondary,
          paddingBottom: '1rem',
          borderBottom: `1px solid ${theme.border}`
        }}>
          <img
            src={post.author.avatarUrl}
            alt={post.author.username}
            onClick={() => navigate(`/author/${post.author._id || post.author.id}`)}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              marginRight: '0.75rem',
              cursor: 'pointer'
            }}
          />
          <div>
            <div>
              <strong>{getTranslation(language, 'author')}:</strong>{' '}
              <span
                onClick={() => navigate(`/author/${post.author._id || post.author.id}`)}
                style={{
                  cursor: 'pointer',
                  color: theme.button,
                  textDecoration: 'underline'
                }}
              >
                {post.author.username}
              </span>
            </div>
            <div><strong>{getTranslation(language, 'date')}:</strong> {new Date(post.createdAt).toLocaleDateString(language === 'ru' ? 'ru-RU' : 'en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}</div>
          </div>
        </div>

        <div 
          style={{
            lineHeight: '1.8',
            fontSize: '1rem',
            color: theme.text,
            marginBottom: '2rem',
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word'
          }}
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content) }}
        />

        {post.tags && post.tags.length > 0 && (
          <div style={{ marginTop: '2rem' }}>
            <strong style={{ color: theme.text }}>{getTranslation(language, 'tags')}:</strong>
            <div style={{ marginTop: '0.5rem' }}>
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  style={{
                    backgroundColor: theme.bgSecondary,
                    padding: '0.4rem 0.8rem',
                    borderRadius: '4px',
                    fontSize: '0.9rem',
                    marginRight: '0.5rem',
                    marginBottom: '0.5rem',
                    display: 'inline-block',
                    color: theme.textSecondary
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
};

export default PostDetail;
