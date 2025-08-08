export default function Summary({ expenses }) {
  const total = expenses.reduce((s, e) => s + Number(e.amount), 0);
  return (
    <div className="summary">
      <div>Total items: {expenses.length}</div>
      <div>Total spent: Rs {total.toFixed(2)}</div>
    </div>
  );
}
