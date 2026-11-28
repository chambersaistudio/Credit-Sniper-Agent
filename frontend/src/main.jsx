import SiteAnalytics from './SiteAnalytics';
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { AuthProvider } from './auth'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SiteAnalytics />
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
)
