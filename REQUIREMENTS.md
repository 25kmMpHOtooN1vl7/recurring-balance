# Recurring Balance Calculator

> You have about **30 minutes**. Focus on **Required** first. Think aloud and ask questions. You may use React docs or MDN.

## Context

Build a small app that tracks recurring incomes and bills, then calculates your **cumulative balance** on any date you choose.

Starting balance is **0**. When the user checks a date, show **one total balance** for that date — not a per-item breakdown and not a list of individual occurrences.

You decide the UI, forms, and how to model and store your data.

## Provided

- Vite + React + TypeScript starter (page title and basic styles)
- `STORAGE_KEY`, `loadItems`, `saveItems`, and `clearItems` in `src/storage.ts` (typed with `Item` from `src/types.ts`)
- **Clear all data** button — wipes `STORAGE_KEY` from localStorage and reloads the page

## Required

### 1. Recurring incomes and bills

- User can add recurring **incomes** and **bills**
- User can choose a **start date** (`mm/dd/yyyy`) and **frequency** — `daily` or `weekly` (every 7 days from start)
- Persist data to localStorage under `STORAGE_KEY`
- Restore data on page load

### 2. List saved items

- User can see everything they have saved

### 3. Balance on a date

- User can pick a date (`mm/dd/yyyy`) and see the **balance on that date**
- Show **one total** (e.g. `Balance on 03/15/2025: 3600`)
- **Cumulative balance:** from starting balance 0, add income occurrences and subtract bill occurrences on or before that date, according to each item's start date and frequency

**Daily** — every calendar day from start date through the target date.

**Weekly** — start date, then every 7 days through the target date.

### Example

One weekly **bill** of **100**, start **01/01/2025**. User checks **01/15/2025**.

Occurrences: Jan 1, Jan 8, Jan 15 → three times → balance **-300** (if that is the only item).

A **daily** income of **50**, start **01/01/2025**, check **01/03/2025** → Jan 1, 2, 3 → **+150** (if that is the only item).

## Bonus (if time permits)

- **`monthly` frequency** — same day of month as start date; if that day does not exist (e.g. Jan 31 → Feb), use the last day of that month
- **End date** per item — no occurrences after it
- Input validation with simple inline errors

## Getting started

**Local:**

```bash
npm install
npm run dev
```

**CodeSandbox:** import this folder — dependencies install and the dev server start automatically; use the preview pane.

## Acceptance criteria

- [ ] User can add recurring incomes and bills
- [ ] Data persists across page refresh
- [ ] Saved items are visible on the page
- [ ] Daily and weekly recurrence behave as described
- [ ] Balance is a single number for the entered date (no breakdown)
- [ ] Clear all data resets the app for a fresh start

### Bonus acceptance

- [ ] Monthly recurrence works, including short months (Jan 31 → Feb 28 or 29)
- [ ] End date stops future occurrences
- [ ] Invalid input shows helpful errors
