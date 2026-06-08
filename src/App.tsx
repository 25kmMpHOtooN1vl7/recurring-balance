import { clearItems, STORAGE_KEY } from "./storage"

export default function App() {
  function handleClearStorage() {
    clearItems()
    window.location.reload()
  }

  return (
    <main>
      <h1>Recurring Balance</h1>
      <p className="subtitle">Track recurring incomes and bills, then check your balance on any date.</p>

      <div className="storage-bar">
        <span>
          Data stored in localStorage key <code>{STORAGE_KEY}</code>
        </span>
        <button type="button" className="btn btn-danger" onClick={handleClearStorage}>
          Clear all data
        </button>
      </div>
    </main>
  )
}
