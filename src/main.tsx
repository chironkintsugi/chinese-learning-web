import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/quicksand'
import './theme.css'
import './styles.css'
import './library.css'
import './practice.css'
import './learn.css'
import './account.css'
import './landing.css'
import './phone.css'
import App from './App'
import { AccountProvider } from './account'
import ErrorScreen from './components/ErrorScreen'
import { StoreProvider } from './store'
import { ToastProvider } from './toast'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorScreen>
      <BrowserRouter>
        <ToastProvider>
          <AccountProvider>
            <StoreProvider>
              <App />
            </StoreProvider>
          </AccountProvider>
        </ToastProvider>
      </BrowserRouter>
    </ErrorScreen>
  </StrictMode>,
)
