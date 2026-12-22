import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LightboxProvider } from './components/Lightbox';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectPage from './pages/ProjectPage';
import Engineering from './pages/Engineering';
import About from './pages/About';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <LightboxProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route path="engineering" element={<Engineering />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </LightboxProvider>
  );
}
