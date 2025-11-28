import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { lightTheme, darkTheme } from '../../utils/themes';
import { Post } from '../../types';
import { postsAPI } from '../../services/api';

interface SearchBarProps {
  onSearch?: (results: Post[]) => void;
  onTotalChange?: (total: number) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onTotalChange }) => {
  const { isDark } = useTheme();
  const theme = isDark ? darkTheme : lightTheme;

  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Placeholder for search input
  const searchPlaceholder = 'Search posts...';

  useEffect(() => {
    const performSearch = async () => {
      const trimmedQuery = searchQuery.trim();
      
      if (!trimmedQuery) {
        setResults([]);
        setShowResults(false);
        if (onTotalChange) onTotalChange(0);
        return;
      }

      setLoading(true);
      try {
        const response = await postsAPI.searchPosts(searchQuery, 1, 5);
        setResults(response.posts);
        setShowResults(true);
        if (onTotalChange) onTotalChange(response.total);
        if (onSearch) onSearch(response.posts);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(performSearch, 300);
    return () => clearTimeout(debounceTimer);
  }, [searchQuery, onSearch, onTotalChange]);

  return (
    <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            flex: 1,
            padding: '0.75rem',
            border: `1px solid ${theme.inputBorder}`,
            borderRadius: '4px',
            backgroundColor: theme.input,
            color: theme.text,
            fontSize: '1rem'
          }}
        />
        <button
          onClick={() => {
            if (searchQuery.trim()) {
              setSearchQuery('');
              setResults([]);
              setShowResults(false);
              if (onTotalChange) onTotalChange(0);
            }
          }}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: searchQuery.trim() ? theme.danger : theme.button,
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '1rem',
            minWidth: '50px'
          }}
          title={searchQuery.trim() ? 'Clear search' : 'Search posts'}
        >
          {searchQuery.trim() ? '✕' : '🔍'}
        </button>
      </div>

      {/* Search Results Dropdown */}
      {showResults && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            marginTop: '0.5rem',
            backgroundColor: theme.card,
            border: `1px solid ${theme.border}`,
            borderRadius: '4px',
            boxShadow: `0 4px 8px ${theme.shadow}`,
            zIndex: 1000,
            maxHeight: '400px',
            overflowY: 'auto'
          }}
        >
          {loading ? (
            <div style={{ padding: '1rem', color: theme.text, textAlign: 'center' }}>
              Loading...
            </div>
          ) : results.length === 0 ? (
            <div style={{ padding: '1rem', color: theme.textSecondary, textAlign: 'center' }}>
              No posts found
            </div>
          ) : (
            results.map((post) => (
              <div
                key={post.id}
                style={{
                  padding: '0.75rem 1rem',
                  borderBottom: `1px solid ${theme.border}`,
                  color: theme.text,
                  cursor: 'pointer',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.backgroundColor = theme.bgSecondary;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.backgroundColor = theme.card;
                }}
                onClick={() => {
                  window.location.href = `/post/${post.id}`;
                }}
              >
                <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>
                  {post.title}
                </div>
                <div
                  style={{
                    fontSize: '0.85rem',
                    color: theme.textSecondary,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {post.content.substring(0, 80)}...
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
