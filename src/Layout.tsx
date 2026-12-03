import { Outlet, Link, NavLink } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <nav style={{ padding: 12, background: '#fff', borderBottom: '1px solid #e2e8f0' }}>
        <NavLink to="/" end style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
          Обзор
        </NavLink> {' '}
        <NavLink to="/expenses" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
          Расходы
        </NavLink> {' '}
        <NavLink to="/analytics" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
          Аналитика
        </NavLink> {' '}
        <NavLink to="/budget" style={({ isActive }) => ({ fontWeight: isActive ? 'bold' : 'normal' })}>
          Бюджет
        </NavLink>
      </nav>
      <Outlet />
    </>
  );
}
