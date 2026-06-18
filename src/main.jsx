import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { IntroProvider } from './context/IntroContext'
import { ScrollProvider } from './context/ScrollContext'
import './styles/globals.css'
import './styles/animations.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <IntroProvider>
      <ScrollProvider>
        <App />
      </ScrollProvider>
    </IntroProvider>
  </React.StrictMode>
)