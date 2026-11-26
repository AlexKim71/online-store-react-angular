import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <section className="not-found">
      <h1>404</h1>
      <p>Сторінку або запис не знайдено.</p>
      <Link to="/">Повернутися на головну</Link>
    </section>
  );
}
