import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import { lazy, Suspense } from 'react';
import { Spin } from 'antd';

const MainPage = lazy(() => import('./pages/MainPage'));
const About = lazy(() => import('./pages/About'));
const BlogList = lazy(() => import('./pages/BlogList'));
const PostDetail = lazy(() => import('./pages/PostDetail/PostDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  return (
    <Suspense fallback={<Spin />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<MainPage />} />
          <Route path="about" element={<About />} />
          <Route path="blog" element={<BlogList />} />
          <Route path="posts/:id" element={<PostDetail />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
