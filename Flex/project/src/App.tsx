import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Marketplace from './components/Marketplace';
import Tips from './components/Tips';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import Dashboard from './components/Dashboard';
import { useAuth } from './hooks/useAuth';
import { logOut } from './firebase/auth';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const { user, userData, loading } = useAuth();

  const handleAuthSuccess = () => {
    setIsAuthModalOpen(false);
    setCurrentPage('dashboard');
  };

  // Auto-redirect to dashboard when user logs in
  useEffect(() => {
    if (user && userData && currentPage === 'home') {
      setCurrentPage('dashboard');
    }
  }, [user, userData, currentPage]);

  const handleLogout = async () => {
    await logOut();
    setCurrentPage('home');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const openAuthModal = (mode: 'login' | 'signup' | 'forgot') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {user && currentPage === 'dashboard' ? (
        <Dashboard user={userData} onLogout={handleLogout} />
      ) : (
        <>
          <Header 
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            isLoggedIn={!!user}
            user={userData}
            onLogin={() => openAuthModal('login')}
            onLogout={handleLogout}
          />
          
          <main>
            {currentPage === 'home' && (
              <>
                <Hero 
                  onGetStarted={() => openAuthModal('signup')} 
                  onLearnMore={() => setCurrentPage('about')} 
                />
                <Features onJoinCommunity={() => openAuthModal('signup')} />
              </>
            )}
            {currentPage === 'marketplace' && (
              <Marketplace 
                isLoggedIn={!!user} 
                user={userData} 
                onLogin={() => openAuthModal('login')} 
              />
            )}
            {currentPage === 'tips' && <Tips />}
            {currentPage === 'about' && <About />}
            {currentPage === 'contact' && <Contact />}
          </main>

          <Footer />
        </>
      )}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        mode={authMode}
        setMode={setAuthMode}
        onAuthSuccess={handleAuthSuccess}
      />
    </div>
  );
}

export default App;