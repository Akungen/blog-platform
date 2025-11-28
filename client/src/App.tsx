import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { lightTheme, darkTheme } from './utils/themes';
import { getTranslation } from './utils/translations';
import Navbar from './components/common/Navbar';
import SearchBar from './components/common/SearchBar';
import WeatherWidget from './components/common/WeatherWidget';
import NewsWidget from './components/common/NewsWidget';
import SEOHelmet from './components/common/SEOHelmet';
import LoginForm from './components/auth/LoginForm';
import RegisterForm from './components/auth/RegisterForm';
import PostList from './components/posts/PostList';
import PostDetail from './components/posts/PostDetail';
import EditPostForm from './components/posts/EditPostForm';
import CreatePostForm from './components/posts/CreatePostForm';
import AuthorPosts from './components/posts/AuthorPosts';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Загрузка...</div>;
  }
  
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const HomePage = () => {
  const { isAuthenticated, user } = useAuth();
  const { isDark } = useTheme();
  const { language } = useLanguage();
  const theme = isDark ? darkTheme : lightTheme;
  
  const isMobile = window.innerWidth <= 768;

  return (
    <div style={{ padding: isMobile ? '1rem' : '2rem' }}>
      <SEOHelmet 
        title="Blog Platform - Home | Tech Articles & Insights"
        description="Explore the latest tech articles, tutorials, and insights. Join our community of developers and tech enthusiasts."
        ogTitle="Blog Platform - Share Your Tech Knowledge"
        ogDescription="A modern blogging platform for developers and tech enthusiasts to share articles, tutorials, and insights."
      />
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h1 style={{ color: theme.text, fontSize: window.innerWidth <= 768 ? '1.5rem' : '2rem' }}>
          {getTranslation(language, 'welcome')}
          {isAuthenticated && ` 👋 ${user?.username}`}
        </h1>
        
        {!isAuthenticated && (
          <div style={{ 
            backgroundColor: isDark ? '#1a3a4a' : '#e7f3ff', 
            padding: window.innerWidth <= 768 ? '1rem' : '1.5rem', 
            borderRadius: '8px',
            marginBottom: window.innerWidth <= 768 ? '1rem' : '2rem',
            color: theme.text
          }}>
            <h3 style={{ color: theme.text }}>{getTranslation(language, 'getStarted')}</h3>
            <p style={{ color: theme.textSecondary }}>{getTranslation(language, 'getStartedDesc')}</p>
          </div>
        )}
        
        <div style={{ 
          display: 'flex', 
          gap: '1.5rem', 
          alignItems: 'flex-start',
          flexDirection: window.innerWidth <= 768 ? 'column' : 'row'
        }}>
          <div style={{ width: window.innerWidth <= 768 ? '100%' : '300px', flexShrink: 0 }}>
            <NewsWidget />
          </div>
          <div style={{ flex: 1, minWidth: 0, width: window.innerWidth <= 768 ? '100%' : 'auto' }}>
            <SearchBar />
            <PostList />
          </div>
          <div style={{ width: window.innerWidth <= 768 ? '100%' : '280px', flexShrink: 0 }}>
            <WeatherWidget />
          </div>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <LanguageProvider>
          <AppContent />
        </LanguageProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

function AppContent() {
  const { isDark } = useTheme();
  const theme = isDark ? darkTheme : lightTheme;

  return (
    <Router>
      <div className="App" style={{ backgroundColor: theme.bgSecondary, color: theme.text, minHeight: '100vh' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/author/:authorId" element={<AuthorPosts />} />
          <Route 
            path="/edit-post/:id" 
            element={
              <ProtectedRoute>
                <EditPostForm />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/create-post" 
            element={
              <ProtectedRoute>
                <CreatePostForm />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;