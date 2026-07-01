import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Global context providers
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { WatchlistProvider } from './context/WatchlistContext';
import { ContentProvider } from './context/ContentContext';

// Common structures
import Navbar from './components/Common/Navbar';
import Footer from './components/Common/Footer';
import ScrollToTop from './components/Common/ScrollToTop';
import Spinner from './components/Common/Spinner';

// Pages
import Home from './pages/Home';
import Movies from './pages/Movies';
import TVShows from './pages/TVShows';
import Detail from './pages/Detail';
import MyList from './pages/MyList';
import Search from './pages/Search';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

// Route blocker for authentication-sensitive pages (Watchlist, Profile, Home)
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Spinner size="medium" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Route wrapper that handles standard structure (Navbar and Footer render layout)
const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-background">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <Router>
      <ToastProvider>
        <AuthProvider>
          <WatchlistProvider>
            <ContentProvider>
              
              {/* Handles scroll-to-top on navigation and float back-to-top triggers */}
              <ScrollToTop />

              <Routes>
                {/* Authentication flows */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Library browse routes (Wrapped inside MainLayout) */}
                <Route path="/" element={
                  <ProtectedRoute>
                    <MainLayout>
                      <Home />
                    </MainLayout>
                  </ProtectedRoute>
                } />
                
                <Route path="/movies" element={
                  <ProtectedRoute>
                    <MainLayout>
                      <Movies />
                    </MainLayout>
                  </ProtectedRoute>
                } />
                
                <Route path="/tv-shows" element={
                  <ProtectedRoute>
                    <MainLayout>
                      <TVShows />
                    </MainLayout>
                  </ProtectedRoute>
                } />
                
                <Route path="/detail/:id" element={
                  <ProtectedRoute>
                    <MainLayout>
                      <Detail />
                    </MainLayout>
                  </ProtectedRoute>
                } />
                
                <Route path="/my-list" element={
                  <ProtectedRoute>
                    <MainLayout>
                      <MyList />
                    </MainLayout>
                  </ProtectedRoute>
                } />
                
                <Route path="/search" element={
                  <ProtectedRoute>
                    <MainLayout>
                      <Search />
                    </MainLayout>
                  </ProtectedRoute>
                } />
                
                <Route path="/profile" element={
                  <ProtectedRoute>
                    <MainLayout>
                      <Profile />
                    </MainLayout>
                  </ProtectedRoute>
                } />

                {/* 404 handler page */}
                <Route path="*" element={<NotFound />} />
              </Routes>

            </ContentProvider>
          </WatchlistProvider>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}

export default App;
