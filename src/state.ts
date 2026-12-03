import { useState } from 'react';
import type { Expense } from './types';
import { seed } from './seed';

export function useExpenses() {
  const [list, setList] = useState<Expense[]>(seed);
  const add = (e: Omit<Expense, 'id'>) => setList((p) => [{ ...e, id: String(Date.now()) }, ...p]);
  const update = (id: string, c: Partial<Expense>) => setList((p) => p.map((x) => (x.id === id ? { ...x, ...c } : x)));
  const del = (id: string) => setList((p) => p.filter((x) => x.id !== id));
  return { list, add, update, del };
}

export function useBudget() {
  const [limit, setLimit] = useState(60000);
  return { limit, setLimit };
}