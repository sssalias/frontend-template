import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from '@/core/app/App'
import { BrowserRouter } from 'react-router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
