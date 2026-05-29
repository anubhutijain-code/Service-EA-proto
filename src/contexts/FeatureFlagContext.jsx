import { createContext, useContext, useState } from 'react';

const FeatureFlagContext = createContext({
  bulkCreation: false, setBulkCreation: () => {},
  uiDevPlayground: false, setUiDevPlayground: () => {},
  filteredInbox: false, setFilteredInbox: () => {},
});

export function FeatureFlagProvider({ children }) {
  const [bulkCreation, setBulkCreation] = useState(
    () => localStorage.getItem('ff_bulkCreation') === 'true'
  );
  const [uiDevPlayground, setUiDevPlayground] = useState(
    () => localStorage.getItem('ff_uiDevPlayground') === 'true'
  );
  const [filteredInbox, setFilteredInbox] = useState(
    () => localStorage.getItem('ff_filteredInbox') === 'true'
  );

  function toggleBulkCreation(v) {
    localStorage.setItem('ff_bulkCreation', String(v));
    setBulkCreation(v);
  }
  function toggleUiDevPlayground(v) {
    localStorage.setItem('ff_uiDevPlayground', String(v));
    setUiDevPlayground(v);
  }
  function toggleFilteredInbox(v) {
    localStorage.setItem('ff_filteredInbox', String(v));
    setFilteredInbox(v);
  }

  return (
    <FeatureFlagContext.Provider value={{
      bulkCreation, setBulkCreation: toggleBulkCreation,
      uiDevPlayground, setUiDevPlayground: toggleUiDevPlayground,
      filteredInbox, setFilteredInbox: toggleFilteredInbox,
    }}>
      {children}
    </FeatureFlagContext.Provider>
  );
}

export function useFeatureFlags() {
  return useContext(FeatureFlagContext);
}
