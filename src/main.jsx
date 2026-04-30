import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import './ui/tokens/tokens.scss'
import '../generated/all_ui_scss_uses.scss'
import App from './App.jsx'
import { AppStoreProvider } from './store/AppStore.jsx'
import { ServicesProvider } from './contexts/ServicesContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <AppStoreProvider>
        <ServicesProvider>
          <App />
        </ServicesProvider>
      </AppStoreProvider>
    </HashRouter>
  </StrictMode>,
)
