import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Header from './components/header/header.jsx'
import Hero from './components/hero/hero.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Header>    
    </Header>
    <Hero>
    </Hero>
  </StrictMode>,
)
