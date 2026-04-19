import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import HomePage from './pages/HomePage.jsx'
import SfcPage from './pages/SfcPage.jsx'
import ComputedPage from './pages/ComputedPage.jsx'
import PiniaPage from './pages/PiniaPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="sfc" element={<SfcPage />} />
          <Route path="reactivity" element={<ComputedPage />} />
          <Route path="pinia" element={<PiniaPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
