import { createContext, useContext, useState } from 'react';

const VersionContext = createContext({ version: 'vision', setVersion: () => {} });

export function VersionProvider({ children }) {
  const [version, setVersion] = useState(
    () => localStorage.getItem('protoVersion') || 'vision'
  );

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
