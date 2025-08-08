export default function ExpenseFilter({ category, setCategory, month, setMonth }) {
  return (
    <div className="filter">
      <label>
        Category:
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="All">All</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Bills">Bills</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>
      </label>

      <label>
        Month:
        <input type="month" value={month} onChange={e => setMonth(e.target.value)} />
      </label>

      <button
        className="btn-clear"
        onClick={() => { setCategory('All'); setMonth(''); }}
      >
        Clear
      </button>
    </div>
  );
}
