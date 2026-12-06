import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import { Outlet } from 'react-router-dom';
import cls from './Layout.module.css';

export default function Layout() {
  return (
    <div className={cls.layout}>
      <Header />

      <main className={cls.content}>
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
