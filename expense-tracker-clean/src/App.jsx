import { useState, useEffect } from 'react'
import Header from './Components/Header'
import ExpenseForm from './Components/ExpenseForm'
import ExpenseFilter from './Components/ExpenseFilter'
import ExpenseList from './Components/ExpenseList'
import Summary from './Components/Summary'
import './App.css'

export default function App() {
  const [expenses, setExpenses] = useState([])
  const [category, setCategory] = useState('All')
  const [month, setMonth] = useState('')

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('expenses')) || []
    setExpenses(saved)
  }, [])

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  const addExpense = (expense) => {
    setExpenses(prev => [...prev, { ...expense, id: Date.now() }])
  }

  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

  const filteredExpenses = expenses.filter(e => {
    return (category === 'All' || e.category === category) &&
           (!month || e.date.startsWith(month))
  })

  return (
    <div className="container">
      <Header />
      <ExpenseForm onAdd={addExpense} />
      <ExpenseFilter
        category={category}
        setCategory={setCategory}
        month={month}
        setMonth={setMonth}
      />
      <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
      <Summary expenses={filteredExpenses} />
    </div>
  )
}
