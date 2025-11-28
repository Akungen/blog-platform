import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { lightTheme, darkTheme } from '../../utils/themes';
import { getTranslation } from '../../utils/translations';
import { Post, User } from '../../types';
import { postsAPI } from '../../services/api';

const AuthorPosts: React.FC = () => {
  const { authorId } = useParams<{ authorId: string }>();
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const theme = isDark ? darkTheme : lightTheme;
  
  const [posts, setPosts] = useState<Post[]>([]);
  const [author, setAuthor] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAuthorPosts = async () => {
      if (!authorId) {
        setError('Author ID is missing');
        setLoading(false);
        return;
      }

      try {
        const response = await postsAPI.getPostsByAuthor(authorId);
        setPosts(response.posts);
        setAuthor(response.author);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Error loading author posts');
        console.error('Error fetching author posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAuthorPosts();
  }, [authorId]);

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: theme.text }}>Loading...</div>;
  }

  if (error) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
        <div style={{ color: theme.danger, marginBottom: '1rem' }}>{error}</div>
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
      <button
        onClick={() => navigate(-1)}
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: theme.warning,
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginBottom: '2rem'
        }}
      >
        ← {getTranslation(language, 'backHome')}
      </button>

      {author && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '2rem',
          padding: '1.5rem',
          backgroundColor: theme.card,
          borderRadius: '8px',
          border: `1px solid ${theme.border}`,
        }}>
          <img
            src={author.avatarUrl}
            alt={author.username}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              marginRight: '1.5rem'
            }}
          />
          <div>
            <h1 style={{ margin: '0 0 0.5rem 0', color: theme.text }}>
              {author.username}
            </h1>
            <p style={{ margin: 0, color: theme.textSecondary }}>
              {posts.length} {posts.length === 1 ? 'пост' : 'постов'}
            </p>
          </div>
        </div>
      )}

      <h2 style={{ color: theme.text, marginBottom: '1.5rem' }}>
        {getTranslation(language, 'latestPosts')}
      </h2>

      {posts.length === 0 ? (
        <div style={{ 
          textAlign: 'center', 
          padding: '3rem',
          backgroundColor: theme.card,
          borderRadius: '8px',
          color: theme.text
        }}>
          <p>У этого автора пока нет постов</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {posts.map((post) => (
            <div 
              key={post.id}
              style={{
                border: `1px solid ${theme.border}`,
                borderRadius: '8px',
                padding: '1.5rem',
                backgroundColor: theme.card,
                boxShadow: `0 2px 4px ${theme.shadow}`,
                color: theme.text
              }}
            >
              <h3 style={{ margin: '0 0 0.5rem 0', color: theme.text }}>
                {post.title}
              </h3>
              
              <div style={{ 
                fontSize: '0.9rem',
                color: theme.textSecondary,
                marginBottom: '1rem'
              }}>
                {new Date(post.createdAt).toLocaleDateString(language === 'ru' ? 'ru-RU' : 'en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>

              <p style={{ 
                lineHeight: '1.6',
                marginBottom: '1rem',
                whiteSpace: 'pre-wrap',
                color: theme.text
              }}>
                {post.content.length > 200 
                  ? `${post.content.substring(0, 200)}...` 
                  : post.content
                }
              </p>

              {post.tags && post.tags.length > 0 && (
                <div style={{ marginBottom: '1rem' }}>
                  {post.tags.map((tag, index) => (
                    <span 
                      key={index}
                      style={{
                        backgroundColor: theme.bgSecondary,
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        marginRight: '0.5rem',
                        color: theme.textSecondary
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <button 
                onClick={() => navigate(`/post/${post.id}`)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: theme.button,
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                {getTranslation(language, 'readMore')}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AuthorPosts;
