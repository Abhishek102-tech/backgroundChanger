import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

function changeBg(color) {
  document.body.style.backgroundColor = color;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App onChangeBg={changeBg} />
  </StrictMode>,
)
