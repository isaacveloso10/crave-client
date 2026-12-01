import { BrowserRouter } from 'react-router-dom'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProviderWrapper } from "./context/auth.context";
import './index.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProviderWrapper>
    <App />
    </AuthProviderWrapper>
    </BrowserRouter>
  </StrictMode>,
)
