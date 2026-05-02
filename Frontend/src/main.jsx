import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './App'
import { Wed } from './Wedding2/Wed'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
    {/* <Wed/> */}
  </StrictMode>,
)
