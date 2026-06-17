# Recurring Balance Calculator

> You have about **30 minutes**. Work through **Part 1** first — you do **not** need to finish everything. We care most about your **thinking process**: talk through your approach, tradeoffs, and questions as you work.
>
> Before coding, talk through your approach.
>
> **Docs & lookup:** React docs, MDN, and Google are fine for **syntax, APIs, and library usage** (e.g. date handling, `useState`, `localStorage`). Please do **not** search for full solutions or step-by-step guides for this exercise.

## Context

Build a small app that tracks recurring incomes and bills, then calculates your **cumulative balance** on any date you choose.

Starting balance is **0**. When the user checks a date, show **one total balance** for that date — not a per-item breakdown and not a list of individual occurrences.

You decide the UI, forms, and how to model your data.

**Occupancy / date rule for balance:** count each occurrence on or before the target date, according to the item's start date and frequency.

**Daily** — every calendar day from start date through the target date.

**Weekly** — start date, then every 7 days through the target date.

## Provided

- Vite + React + TypeScript starter (page title and basic styles)
- Empty `Item` type in `src/types.ts` — define the fields you need
- `STORAGE_KEY`, `loadItems`, `saveItems`, and `clearItems` in `src/storage.ts` (**Part 2 only**)
- **Clear all data** button in `App.tsx` — already wired to `clearItems()`; useful once Part 2 is done

---

## Part 1 — Core app (in-memory)

Use React state (`useState` or similar). Data can live in memory for now — **no localStorage yet**.

### Step 1: Add recurring incomes and bills

- User can add recurring **incomes** and **bills**
- User can choose a **start date** (`mm/dd/yyyy`) and **frequency** — `daily` or `weekly` (every 7 days from start)

### Step 2: List saved items

- User can see everything they have added in the current session

### Step 3: Balance on a date

- User can pick a date (`mm/dd/yyyy`) and see the **balance on that date**
- Show **one total** (e.g. `Balance on 03/15/2025: 3600`)
- **Cumulative balance:** from starting balance 0, add income occurrences and subtract bill occurrences on or before that date

### Examples

One weekly **bill** of **100**, start **01/01/2025**. User checks **01/15/2025**.

Occurrences: Jan 1, Jan 8, Jan 15 → three times → balance **-300** (if that is the only item).

A **daily** income of **50**, start **01/01/2025**, check **01/03/2025** → Jan 1, 2, 3 → **+150** (if that is the only item).

---

## Part 2 — Persist with localStorage

Wire up the provided storage helpers in `src/storage.ts`:

- On page load, initialize state from `loadItems()`
- Whenever items change, call `saveItems(items)` so data survives a refresh
- Confirm **Clear all data** wipes storage and resets the app

---

## Bonus (if time permits)

- **`monthly` frequency** — same day of month as start date; if that day does not exist (e.g. Jan 31 → Feb), use the last day of that month
- **End date** per item — no occurrences after it
