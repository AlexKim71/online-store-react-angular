import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAppSelector } from '../../app/hooks';
import { selectSelectedResourceCount } from '../../features/catalog/selectionSlice';

export function Layout() {
  const { theme, toggleTheme } = useTheme();
  const selectedCount = useAppSelector(selectSelectedResourceCount);

  return (
    <div>
      <header className="app-header">
        <nav className="main-nav" aria-label="Головна навігація">
          <NavLink to="/">Дашборд</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/requests">Заявки</NavLink>
          <NavLink to="/admin">Адмін-панель</NavLink>
        </nav>
        <div>
          <span className="selected-count">Обрано: {selectedCount}</span>
          <button type="button" onClick={toggleTheme} aria-label="Змінити тему">
            Тема: {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </header>
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}
