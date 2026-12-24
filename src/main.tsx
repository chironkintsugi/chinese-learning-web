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
import App from './App'
import { AccountProvider } from './account'
import { StoreProvider } from './store'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AccountProvider>
        <StoreProvider>
          <App />
        </StoreProvider>
      </AccountProvider>
    </BrowserRouter>
  </StrictMode>,
)
