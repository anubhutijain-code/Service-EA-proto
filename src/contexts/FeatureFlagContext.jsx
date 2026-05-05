import { createContext, useContext, useState } from 'react';

const FeatureFlagContext = createContext({ bulkCreation: false, setBulkCreation: () => {} });

export function FeatureFlagProvider({ children }) {
  const [bulkCreation, setBulkCreation] = useState(
    () => localStorage.getItem('ff_bulkCreation') === 'true'
  );

  function toggle(v) {
    localStorage.setItem('ff_bulkCreation', String(v));
    setBulkCreation(v);
  }

  return (
    <FeatureFlagContext.Provider value={{ bulkCreation, setBulkCreation: toggle }}>
      {children}
    </FeatureFlagContext.Provider>
  );
}

export function useFeatureFlags() {
  return useContext(FeatureFlagContext);
}
