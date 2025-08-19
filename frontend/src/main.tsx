import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import routes from "./routes.tsx"
import { createBrowserRouter, RouterProvider } from 'react-router'
import ThemeProvider from './contexts/ThemeProvider.tsx'

const router = createBrowserRouter(routes);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme='dark'>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
)
