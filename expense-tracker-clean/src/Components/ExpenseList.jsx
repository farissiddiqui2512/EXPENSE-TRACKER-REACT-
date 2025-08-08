export default function ExpenseList({ expenses, onDelete }) {
  if (!expenses.length) return <p className="empty">No expenses found.</p>;

  return (
    <ul className="expense-list">
      {expenses.map(e => (
        <li key={e.id} className="expense-item">
          <div>
            <strong>{e.title}</strong>
            <div className="meta">{e.category} • {e.date}</div>
          </div>

          <div className="right">
            <div className="amount">Rs {e.amount}</div>
            <button className="del" onClick={() => onDelete(e.id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
