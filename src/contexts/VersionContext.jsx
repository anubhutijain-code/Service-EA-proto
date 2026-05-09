import { createContext, useContext, useState } from 'react';

const VERSION_MIGRATION = { mvp: 'ea', 'ea-mvp': 'ea', 'ea-ideal': 'ga' };

const VersionContext = createContext({ version: 'vision', setVersion: () => {} });

export function VersionProvider({ children }) {
  const [version, setVersion] = useState(() => {
    const stored = localStorage.getItem('protoVersion') || 'vision';
    return VERSION_MIGRATION[stored] ?? stored;
  });

  function setVersionPersisted(v) {
    localStorage.setItem('protoVersion', v);
    setVersion(v);
  }

  return (
    <VersionContext.Provider value={{ version, setVersion: setVersionPersisted }}>
      {children}
    </VersionContext.Provider>
  );
}

export function useVersion() {
  return useContext(VersionContext);
}
