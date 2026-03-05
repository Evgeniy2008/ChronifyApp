import React from 'react';
import { Calendar } from './components/Calendar/Calendar';
import { AuthForm } from './components/Auth/AuthForm';
import { useAuth } from './hooks/useAuth';
import { useTheme } from './hooks/useTheme';
import { GlobalStyles } from './styles/GlobalStyles';

const App: React.FC = () => {
  const { login, register, logout, user, isAuthenticated, isInitializing } = useAuth();
  const { theme, toggleTheme } = useTheme();

  if (isInitializing) {
    return (
      <>
        <GlobalStyles />
      </>
    );
  }

  return (
    <>
      <GlobalStyles />
      {isAuthenticated && user ? (
        <Calendar
          user={user}
          onLogout={logout}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      ) : (
        <AuthForm onLogin={login} onRegister={register} />
      )}
    </>
  );
};

export default App;
