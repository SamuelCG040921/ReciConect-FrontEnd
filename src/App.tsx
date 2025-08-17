import React, { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import RegisterScreen from './components/RegisterScreen';
import UserDashboard from './components/UserDashboard';
import AdminDashboard from './components/AdminDashboard';
import CollectorDashboard from './components/CollectorDashboard';

type Screen = 'login' | 'register' | 'user-dashboard' | 'admin-dashboard' | 'collector-dashboard';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [user, setUser] = useState<{ name: string; role: 'user' | 'admin' | 'collector' } | null>(null);

  const handleLogin = (email: string, password: string) => {
    // Simulación de login - en producción sería una llamada a API
    if (email === 'admin@reciconnect.com') {
      setUser({ name: 'Administrador', role: 'admin' });
      setCurrentScreen('admin-dashboard');
    } else if (email === 'empresa@recolectora.com') {
      setUser({ name: 'EcoRecolecta SA', role: 'collector' });
      setCurrentScreen('collector-dashboard');
    } else {
      setUser({ name: 'Usuario', role: 'user' });
      setCurrentScreen('user-dashboard');
    }
  };

  const handleRegister = (userData: any) => {
    if (userData.role === 'collector') {
      setUser({ name: userData.fullName, role: 'collector' });
      setCurrentScreen('collector-dashboard');
    } else {
      setUser({ name: userData.fullName, role: 'user' });
      setCurrentScreen('user-dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('login');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return (
          <LoginScreen
            onLogin={handleLogin}
            onSwitchToRegister={() => setCurrentScreen('register')}
          />
        );
      case 'register':
        return (
          <RegisterScreen
            onRegister={handleRegister}
            onSwitchToLogin={() => setCurrentScreen('login')}
          />
        );
      case 'user-dashboard':
        return (
          <UserDashboard
            user={user}
            onLogout={handleLogout}
          />
        );
      case 'admin-dashboard':
        return (
          <AdminDashboard
            user={user}
            onLogout={handleLogout}
          />
        );
      case 'collector-dashboard':
        return (
          <CollectorDashboard
            user={user}
            onLogout={handleLogout}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderScreen()}
    </div>
  );
}

export default App;