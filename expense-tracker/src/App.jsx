import { useState, useEffect } from 'react';
import Header from './components/Header';
import ExpenseForm from './components/ExpenseForm';
import ExpenseFilter from './components/ExpenseFilter';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterMonth, setFilterMonth] = useState('');

  // Load from localStorage or seed sample data
  useEffect(() => {
    const stored = localStorage.getItem('expenses');
    if (stored) {
      setExpenses(JSON.parse(stored));
    } else {
      const sample = [
        { id: 'e1', title: 'Groceries', amount: 1200, category: 'Food', date: '2025-08-05' },
        { id: 'e2', title: 'Bus Ticket', amount: 50, category: 'Transport', date: '2025-08-06' },
        { id: 'e3', title: 'Movie', amount: 500, category: 'Entertainment', date: '2025-07-20' }
      ];
      setExpenses(sample);
    }
  }, []);

  // Save to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    const newExpense = { ...expense, id: Date.now().toString() };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const deleteExpense = (id) => {
    if (!confirm('Delete this expense?')) return;
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const filtered = expenses.filter(e => {
    if (filterCategory !== 'All' && e.category !== filterCategory) return false;
    if (filterMonth && e.date.slice(0, 7) !== filterMonth) return false;
    return true;
  });

  return (
    <div className="app">
      <Header />
      <main className="container">
        <ExpenseForm onAdd={addExpense} />
        <ExpenseFilter
          category={filterCategory}
          setCategory={setFilterCategory}
          month={filterMonth}
          setMonth={setFilterMonth}
        />
        <Summary expenses={filtered} />
        <ExpenseList expenses={filtered} onDelete={deleteExpense} />
      </main>
    </div>
  );
}

export default App;
