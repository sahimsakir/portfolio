import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HAS_BLOG } from '@/constants';
import { ThemeProvider } from '@/context/ThemeContext';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { Loader } from '@/components/common/Loader';
import { Layout } from '@/components/layout/Layout';
import { Home } from '@/pages/Home';
import { NotFound } from '@/pages/NotFound';

const Blog = lazy(() => import('@/pages/Blog').then((m) => ({ default: m.Blog })));
const BlogPostPage = lazy(() => import('@/pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage })));

const INTRO_SEEN_KEY = 'intro-seen';

// The intro plays once per browser session, and never for visitors who prefer reduced motion.
function shouldPlayIntro() {
  return (
    !window.sessionStorage.getItem(INTRO_SEEN_KEY) &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function App() {
  const [isLoading, setIsLoading] = useState(shouldPlayIntro);

  useEffect(() => {
    if (!isLoading) return;
    const timer = setTimeout(() => {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
      setIsLoading(false);
    }, 1300);
    return () => clearTimeout(timer);
  }, [isLoading]);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <Loader isLoading={isLoading} />
          <BrowserRouter>
            <Layout>
              <Suspense fallback={<div className="min-h-screen" />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  {HAS_BLOG && <Route path="/blog" element={<Blog />} />}
                  {HAS_BLOG && <Route path="/blog/:slug" element={<BlogPostPage />} />}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </Layout>
          </BrowserRouter>
        </ThemeProvider>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
