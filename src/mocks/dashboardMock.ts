import { seed } from '../seed';

export function fetchDashboardMock(): Promise<{ monthTotal: number; byCategory: Array<{ category: string; label: string; total: number }> }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const months = ['2026-12'];
      const filtered = seed.filter((e) => e.date.startsWith(months[0]));
      const cats = ['products', 'transport', 'cafe', 'housing', 'other'] as const;
      const byCategory = cats.map((c) => ({
        category: c,
        label: { products: 'Продукты', transport: 'Транспорт', cafe: 'Кафе', housing: 'Жильё', other: 'Прочее' }[c],
        total: filtered.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0),
      }));
      resolve({ monthTotal: filtered.reduce((s, e) => s + e.amount, 0), byCategory });
    }, 700);
  });
}