import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { lightTheme, darkTheme } from '../../utils/themes';
import { getTranslation } from '../../utils/translations';
import { Post } from '../../types';
import { postsAPI } from '../../services/api';
import { sanitizeText } from '../../utils/sanitize';

const PostList: React.FC = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const { isAuthenticated } = useAuth();
  const theme = isDark ? darkTheme : lightTheme;
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const handleVote = async (postId: string, voteType: 'up' | 'down') => {
    if (!isAuthenticated) {
      alert('Please login to vote');
      return;
    }

    try {
      const currentPost = posts.find(p => p.id === postId);
      const isRemoving = (voteType === 'up' && currentPost?.userUpvoted) || 
                        (voteType === 'down' && currentPost?.userDownvoted);
      
      const result = await postsAPI.votePost(postId, isRemoving ? 'remove' : voteType);
      
      setPosts(posts.map(post => 
        post.id === postId 
          ? { 
              ...post, 
              upvotes: result.upvotes,
              downvotes: result.downvotes,
              userUpvoted: result.userVote === 'up',
              userDownvoted: result.userVote === 'down'
            }
          : post
      ));
    } catch (error) {
      console.error('Error voting:', error);
    }
  };
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await postsAPI.getAllPosts();
        setPosts(response.posts);
      } catch (err: any) {
        setError(getTranslation(language, 'errorLoadingPosts'));
        console.error('Error fetching posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: theme.text }}>Loading...</div>;
  }

  if (error) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: 'red' }}>{error}</div>;
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: theme.text }}>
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
          <p>{getTranslation(language, 'noPosts')}</p>
          <p>{getTranslation(language, 'beFirst')}</p>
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
                display: 'flex', 
                alignItems: 'center', 
                marginBottom: '1rem',
                fontSize: '0.9rem',
                color: theme.textSecondary
              }}>
                <img 
                  src={post.author.avatarUrl} 
                  alt={post.author.username}
                  onClick={() => navigate(`/author/${post.author._id || post.author.id}`)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    marginRight: '0.5rem',
                    cursor: 'pointer'
                  }}
                />
                <span>
                  Автор:{' '}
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
                </span>
                <span style={{ margin: '0 0.5rem' }}>•</span>
                <span>{new Date(post.createdAt).toLocaleDateString(language === 'ru' ? 'ru-RU' : 'en-US')}</span>
              </div>

              <p style={{ 
                lineHeight: '1.6',
                marginBottom: '1rem',
                whiteSpace: 'pre-wrap',
                color: theme.text
              }}>
                {sanitizeText(post.content).length > 200 
                  ? `${sanitizeText(post.content).substring(0, 200)}...` 
                  : sanitizeText(post.content)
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
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button
                    onClick={() => handleVote(post.id, 'up')}
                    style={{
                      padding: '0.5rem 0.75rem',
                      backgroundColor: post.userUpvoted ? '#28a745' : theme.bgSecondary,
                      color: post.userUpvoted ? 'white' : theme.text,
                      border: `1px solid ${theme.border}`,
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '1.2rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                    title="Upvote"
                  >
                    ⬆ <span style={{ fontSize: '0.9rem' }}>{post.upvotes || 0}</span>
                  </button>
                  <button
                    onClick={() => handleVote(post.id, 'down')}
                    style={{
                      padding: '0.5rem 0.75rem',
                      backgroundColor: post.userDownvoted ? '#dc3545' : theme.bgSecondary,
                      color: post.userDownvoted ? 'white' : theme.text,
                      border: `1px solid ${theme.border}`,
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '1.2rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                    title="Downvote"
                  >
                    ⬇ <span style={{ fontSize: '0.9rem' }}>{post.downvotes || 0}</span>
                  </button>
                </div>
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
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostList;