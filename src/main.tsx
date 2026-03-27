import React from 'react'
import ReactDOM from 'react-dom/client'
import { MantineProvider } from '@mantine/core'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { theme } from './theme'
import '@mantine/core/styles.css'
import './index.css'

// Custom amber cursor
const cursor = document.createElement('div')
cursor.id = 'custom-cursor'
document.body.appendChild(cursor)

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px'
  cursor.style.top = e.clientY + 'px'
})

document.addEventListener('mouseover', (e) => {
  const target = e.target as HTMLElement
  if (target.matches('a, button, [role="button"], input, textarea, label')) {
    cursor.classList.add('expanded')
  } else {
    cursor.classList.remove('expanded')
  }
})

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <MantineProvider theme={theme}>
        <App />
      </MantineProvider>
    </BrowserRouter>
  </React.StrictMode>
)