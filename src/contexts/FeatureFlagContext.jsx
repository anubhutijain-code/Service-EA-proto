import { createContext, useContext, useState } from 'react';

const FeatureFlagContext = createContext({
  bulkCreation: false, setBulkCreation: () => {},
  uiDevPlayground: false, setUiDevPlayground: () => {},
});

export function FeatureFlagProvider({ children }) {
  const [bulkCreation, setBulkCreation] = useState(
    () => localStorage.getItem('ff_bulkCreation') === 'true'
  );
  const [uiDevPlayground, setUiDevPlayground] = useState(
    () => localStorage.getItem('ff_uiDevPlayground') === 'true'
  );

  function toggleBulkCreation(v) {
    localStorage.setItem('ff_bulkCreation', String(v));
    setBulkCreation(v);
  }
  function toggleUiDevPlayground(v) {
    localStorage.setItem('ff_uiDevPlayground', String(v));
    setUiDevPlayground(v);
  }

  return (
    <FeatureFlagContext.Provider value={{
      bulkCreation, setBulkCreation: toggleBulkCreation,
      uiDevPlayground, setUiDevPlayground: toggleUiDevPlayground,
    }}>
      {children}
    </FeatureFlagContext.Provider>
  );
}

export function useFeatureFlags() {
  return useContext(FeatureFlagContext);
}
