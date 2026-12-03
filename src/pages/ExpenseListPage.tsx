import { seed } from '../seed';

export default function ExpenseListPage() {
  return (
    <main style={{ padding: 16 }}>
      <h1>Расходы</h1>
      <ul>
        {seed.map((e) => (
          <li key={e.id}>
            {e.title} — {e.amount.toLocaleString('ru-RU')} ₽ ({e.category})
          </li>
        ))}
      </ul>
      <p>Заглушка списка расходов</p>
    </main>
  );
}