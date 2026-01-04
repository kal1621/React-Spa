import React, { createContext, useState, useContext, useCallback } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [visits, setVisits] = useState(0);
  const [user, setUser] = useState(null);

 const toggleTheme = useCallback(() => {
  setTheme(prev => {
    const newTheme = prev === 'light' ? 'dark' : 'light';
    // Update DOM after state is set
    setTimeout(() => {
      document.body.className = newTheme;
    }, 0);
    return newTheme;
  });
}, []);

  const incrementVisits = useCallback(() => {
    setVisits(prev => prev + 1);
  }, []); // No dependencies = stable function

  const resetVisits = useCallback(() => {
    setVisits(0);
  }, []);

  return (
    <AppContext.Provider value={{
      theme,
      toggleTheme,
      visits,
      incrementVisits,
      resetVisits,
      user,
      setUser
    }}>
      {children}
    </AppContext.Provider>
  );
};