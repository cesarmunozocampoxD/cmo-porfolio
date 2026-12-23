import { lazy, Suspense, useEffect, useState } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { Box } from '@mui/material';
import MUIRoot from './providers.jsx';
import Header from '../shared/components/layout/Header.jsx';
import Footer from '../shared/components/layout/Footer.jsx';
import ScrollToTopButton from '../shared/components/ui/ScrollToTopButton.jsx';
import ScrollToTopOnNavigate from '../shared/components/ui/ScrollToTopOnNavigate.jsx';
import PageLoader from '../shared/components/ui/PageLoader.jsx';

const Home = lazy(() => import('../features/home'));
const BlogList = lazy(() => import('../features/blog/components/BlogList.jsx'));
const BlogPost = lazy(() => import('../features/blog/components/BlogPost.jsx'));
const Courses = lazy(() => import('../features/courses/components/Courses.jsx'));
const CourseDetail = lazy(() => import('../features/courses/components/CourseDetail.jsx'));
const Lesson = lazy(() => import('../features/courses/components/Lesson.jsx'));
const AiSolutions = lazy(() => import('../features/ai-solutions'));
const Services = lazy(() => import('../features/services'));
const Work = lazy(() => import('../features/work'));
const AboutMe = lazy(() => import('../features/about'));
const Contact = lazy(() => import('../features/contact'));
const NotFound = lazy(() => import('../shared/components/layout/NotFound.jsx'));

function Layout({ mode, onToggleMode }) {
  return (
    <MUIRoot mode={mode}>
      <ScrollToTopOnNavigate />
      <Header mode={mode} onToggleMode={onToggleMode} />
      <Box component="main" sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </Box>
      <Footer />
      <ScrollToTopButton />
    </MUIRoot>
  );
}

const THEME_STORAGE_KEY = 'theme-mode';

const getInitialMode = () => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // localStorage unavailable (e.g. strict private browsing)
  }
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
};

const LEGACY_REDIRECTS = {
  services: '/servicios',
  courses: '/cursos',
  projects: '/trabajo',
  proyectos: '/trabajo',
  contact: '/contacto',
  about: '/sobre-mi',
};

function App() {
  const [mode, setMode] = useState(getInitialMode);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', mode === 'dark');
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', mode === 'dark' ? '#121110' : '#F7F5F0');
  }, [mode]);

  const toggleMode = () => {
    setMode((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // localStorage unavailable; theme still updates for this session
      }
      return next;
    });
  };

  return (
    <Routes>
      <Route element={<Layout mode={mode} onToggleMode={toggleMode} />}>
        <Route index element={<Home />} />
        <Route path="blog" element={<BlogList />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="cursos" element={<Courses />} />
        <Route path="cursos/:courseSlug" element={<CourseDetail />} />
        <Route path="cursos/:courseSlug/:lessonSlug" element={<Lesson />} />
        <Route path="soluciones-ia" element={<AiSolutions />} />
        <Route path="servicios" element={<Services />} />
        <Route path="trabajo" element={<Work />} />
        <Route path="sobre-mi" element={<AboutMe />} />
        <Route path="contacto" element={<Contact />} />
        {Object.entries(LEGACY_REDIRECTS).map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
