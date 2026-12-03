import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchDashboardMock } from '../mocks/dashboardMock';

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardMock().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  if (loading) return <main style={{ padding: 16 }}><h1>Обзор месяца</h1><p>Загрузка...</p></main>;

  return (
    <main style={{ padding: 16 }}>
      <h1>Обзор месяца</h1>
      <p>Потрачено за месяц: {data.monthTotal.toLocaleString('ru-RU')} ₽</p>
      <ul>
        {data.byCategory.map((c: any) => (
          <li key={c.category}>
            <Link to={'/expenses?category=' + c.category}>{c.label} — {c.total.toLocaleString('ru-RU')} ₽</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}