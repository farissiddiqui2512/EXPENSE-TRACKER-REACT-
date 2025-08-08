import { useState } from 'react';

const categories = ['Food', 'Transport', 'Bills', 'Entertainment', 'Other'];

export default function ExpenseForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!title || !amount || !date) {
      alert('Please fill Title, Amount and Date');
      return;
    }
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) {
      alert('Enter a valid amount');
      return;
    }
    onAdd({ title, amount: amt, category, date });
    setTitle('');
    setAmount('');
    setCategory('Food');
    setDate('');
  };

  return (
    <form className="expense-form" onSubmit={submit}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <input
        type="date"
        value={date}
        onChange={e => setDate(e.target.value)}
      />
      <button type="submit" className="btn">Add Expense</button>
    </form>
  );
}
