import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('kharchaExpenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const [category, setCategory] = useState('Food');

  useEffect(() => {
    localStorage.setItem('kharchaExpenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount || !date) return;

    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      amount: parseFloat(amount),
      date,
      category,
    };

    setExpenses([newExpense, ...expenses]); // newest first
    setTitle('');
    setAmount('');
    setDate('');
    setCategory('Food');
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  const totalKharcha = expenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2);

  return (
    <div className="app-container">
      <div className="dashboard-grid">
        {/* Left Panel: Form + Total */}
        <div className="left-panel">
          <h1>Kharcha Tracker</h1>

          <div className="total-card">
            <p>Total Kharcha</p>
            <h2>₹{totalKharcha}</h2>
          </div>

          <form onSubmit={addExpense} className="add-form">
            <input
              type="text"
              placeholder="Kis cheez pe kharcha? (e.g. Chai)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Kitna? (₹)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              step="0.01"
              required
            />
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="Food">Food & Drink</option>
              <option value="Transport">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Bills">Bills</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Other">Other</option>
            </select>

            <button type="submit" className="add-btn">
              + Add Kharcha
            </button>
          </form>

          <p className="bottom-text">Aaj Tak Ke Kharche</p>
          {expenses.length === 0 && (
            <p className="empty-msg">Abhi koi kharcha nahi... shuru karo!</p>
          )}
        </div>

        {/* Right Panel: Recent Expenses Table */}
        <div className="right-panel">
          <h2>Recent Expenses</h2>

          {expenses.length === 0 ? (
            <p className="empty-table">No recent expenses. Add one to get started!</p>
          ) : (
            <table className="expenses-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Item</th>
                  <th>Category</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {expenses.map((exp) => (
                  <tr key={exp.id}>
                    <td>{exp.date}</td>
                    <td>{exp.title}</td>
                    <td className="category">{exp.category}</td>
                    <td className="amount">₹{exp.amount.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Wallet Illustration at bottom */}
          <div className="wallet-illustration">
            <div className="wallet-icon">💰</div> {/* Real SVG ya img daal sakta hai */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;