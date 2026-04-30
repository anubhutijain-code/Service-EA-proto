import { createContext, useContext, useMemo } from 'react';
import { uiServiceSet } from 'asana/web/test_mocks/ui_service_set/ui_service_set';

const ServicesContext = createContext(null);

export function ServicesProvider({ children }) {
  const services = useMemo(() => uiServiceSet({}).services, []);
  return (
    <ServicesContext.Provider value={services}>
      {children}
    </ServicesContext.Provider>
  );
}

export function useServices() {
  return useContext(ServicesContext);
}
