import { NavLink, useLocation } from 'react-router-dom';
import cls from './Header.module.css';
const links = [
  {
    id: 1,
    title: 'Главная',
    path: '/',
  },
  {
    id: 2,
    title: 'О нас',
    path: '/about',
  },
  {
    id: 3,
    title: 'Посты',
    path: '/blog',
  },
];
export default function Header() {
  const { pathname } = useLocation();
  return (
    <header className={cls.header}>
      <h1 className={cls.header__name}>Blog</h1>
      <nav className={cls.header__nav}>
        <ul className={cls.header__navLinks}>
          {links.map((i) => {
            return (
              <li className={cls.nav__link} key={i.id}>
                <NavLink
                  className={pathname === i.path ? cls.active : ''}
                  to={i.path}>
                  {i.title}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
