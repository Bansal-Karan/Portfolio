import './App.css'
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

const Home = lazy(() => import('./components/Home.jsx'));
const About = lazy(() => import('./components/About.jsx'));
const Projects = lazy(() => import('./components/Projects.jsx'));

const PageLoader = () => (
  <div className="route-loading" role="status" aria-live="polite">
    <span className="route-loader" />
    <span>Loading page...</span>
  </div>
);

const PageLayout = ({ children }) => (
  <>
    <Navbar />
    <Suspense fallback={<PageLoader />}>{children}</Suspense>
    <Footer />
  </>
);

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <PageLayout><Home /></PageLayout> },
    { path: "/about", element: <PageLayout><About /></PageLayout> },
    { path: "/projects", element: <PageLayout><Projects /></PageLayout> }
  ]);

  return <RouterProvider router={router} />;
}

export default App
