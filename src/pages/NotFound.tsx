import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main style={{ padding: 16 }}>
      <h1>Страница не найдена</h1>
      <p>Такой страницы нет.</p>
      <Link to="/">На главную</Link>
    </main>
  );
}
