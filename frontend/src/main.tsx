import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import routes from "./routes.tsx"
import { createBrowserRouter, RouterProvider } from 'react-router'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'
import ThemeProvider from './contexts/ThemeProvider.tsx'
import SelectedSceneProvider from './contexts/SceneProvider.tsx'

const queryClient = new QueryClient();
const router = createBrowserRouter(routes);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme='dark'>
        <SelectedSceneProvider>
          <RouterProvider router={router} />
        </SelectedSceneProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
)
