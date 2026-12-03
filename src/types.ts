export type Category = 'products' | 'transport' | 'cafe' | 'housing' | 'other';
export type PaymentMethod = 'card' | 'cash' | 'sbp';
export interface Expense {
  id: string;
  title: string;
  note: string;
  amount: number;
  date: string;
  category: Category;
  required: boolean;
  paymentMethod: PaymentMethod;
}