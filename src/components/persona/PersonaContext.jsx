import { createContext, useContext, useState, useEffect } from 'react';

const PersonaContext = createContext();

export function PersonaProvider({ children }) {
  const [activePersona, setActivePersona] = useState('firstTime');
  const [isPersonaLoading, setIsPersonaLoading] = useState(true);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('voteSmart_persona');
      if (stored) {
        setActivePersona(stored);
      }
    } catch (error) {
      console.error('Error fetching persona:', error);
    }
    setIsPersonaLoading(false);
  }, []);

  const setPersona = (id) => {
    setActivePersona(id);
    try {
      localStorage.setItem('voteSmart_persona', id);
    } catch (error) {
      console.error('Error saving persona:', error);
    }
  };

  return (
    <PersonaContext.Provider value={{ activePersona, setPersona, isPersonaLoading }}>
      {children}
    </PersonaContext.Provider>
  );
}

export const usePersona = () => useContext(PersonaContext);
