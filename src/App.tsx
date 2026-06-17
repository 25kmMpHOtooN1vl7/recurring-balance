import { clearItems, STORAGE_KEY } from "./storage"

export default function App() {
  function handleClearStorage() {
    clearItems()
    window.location.reload()
  }

  return (
    <main>
      <h1>Recurring Balance</h1>
      <p className="subtitle">
        Part 1: build the in-memory app. Part 2: persist with localStorage.
      </p>

      <div className="storage-bar">
        <span>
          Part 2 uses localStorage key <code>{STORAGE_KEY}</code>
        </span>
        <button type="button" className="btn btn-danger" onClick={handleClearStorage}>
          Clear all data
        </button>
      </div>
    </main>
  )
}
