import { useDispatch } from 'react-redux';
import { NavLink, Outlet } from 'react-router-dom';
import { useAppSelector } from '../../app/hooks';
import { selectSelectedResourceCount } from '../../features/catalog/selectionSlice';
import {
  selectDemoRole,
  selectIsEditor,
  toggleDemoRole,
} from '../../features/auth/demoRoleSlice';
import { useTheme } from '../context/ThemeContext';

export function Layout() {
  const dispatch = useDispatch();
  const role = useAppSelector(selectDemoRole);
  const isEditor = useAppSelector(selectIsEditor);
  const selectedCount = useAppSelector(selectSelectedResourceCount);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-shell">
      <header className="app-header">
        <NavLink className="brand" to="/" aria-label="На головну сторінку магазину">
          Крамниця <span>Модуль 2</span>
        </NavLink>

        <nav className="main-nav" aria-label="Головна навігація">
          <NavLink to="/" end>Огляд</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/requests">Заявки</NavLink>
          {isEditor && <NavLink to="/admin">Керування</NavLink>}
        </nav>

        <div className="header-actions">
          <span className="selected-count">Обране: {selectedCount}</span>
          <span className="role-badge">Роль: {role}</span>
          <button type="button" onClick={() => dispatch(toggleDemoRole())}>
            Перемкнути роль
          </button>
          <button type="button" onClick={toggleTheme} aria-label="Змінити тему">
            {theme === 'light' ? 'Темна тема' : 'Світла тема'}
          </button>
        </div>
      </header>

      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}
