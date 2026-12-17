
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Layout } from './layout/Layout'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { SkillsPage } from './pages/SkillsPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { EducationPage } from './pages/EducationPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ServicesPage } from './pages/ServicesPage'
import { BlogPage } from './pages/BlogPage'
import { ContactPage } from './pages/ContactPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { DocuMindAIPage } from './pages/DocuMindAIPage'
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/about', element: <AboutPage /> },
      { path: '/skills', element: <SkillsPage /> },
      { path: '/experience', element: <ExperiencePage /> },
      { path: '/education', element: <EducationPage /> },
      { path: '/projects', element: <ProjectsPage /> },
      { path: '/services', element: <ServicesPage /> },
      { path: '/blog', element: <BlogPage /> },
      { path: '/contact', element: <ContactPage /> },
      { path: '*', element: <NotFoundPage /> },
      { path: '/projects/documind-ai', element: <DocuMindAIPage /> },
    ],
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
