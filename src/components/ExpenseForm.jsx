import { useState } from 'react'
import {
  detectExpenseCategory,
  getCategoriesForType,
  normalizeCategory,
} from '../utils/category'
import {
  formatMonthLabel,
  getMonthKeyFromDate,
  getTodayDate,
} from '../utils/month'
import { TRANSACTION_TYPES } from '../utils/transactions'

const AUTO_CATEGORY = ''
const inputClass =
  'w-full rounded-xl border border-slate-600 bg-slate-900 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30'
const labelClass = 'mb-1.5 block text-sm font-medium text-slate-300'

function getDefaultCategory(type) {
  // Expenses auto-detect from the title; income starts on the first income category
  return type === TRANSACTION_TYPES.INCOME
    ? getCategoriesForType(type)[0]
    : AUTO_CATEGORY
}

function ExpenseForm({ onAddExpense }) {
  const [type, setType] = useState(TRANSACTION_TYPES.EXPENSE)
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState(AUTO_CATEGORY)
  const [date, setDate] = useState(getTodayDate)
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  const isIncome = type === TRANSACTION_TYPES.INCOME
  const savedMonthLabel = date ? formatMonthLabel(getMonthKeyFromDate(date)) : ''

  function handleTypeChange(nextType) {
    setType(nextType)
    setCategory(getDefaultCategory(nextType))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    const parsedAmount = parseFloat(amount)

    if (!trimmedTitle) {
      setError('Title cannot be empty.')
      return
    }
    if (Number.isNaN(parsedAmount) || parsedAmount <= 0) {
      setError('Amount must be greater than zero.')
      return
    }
    if (!date) {
      setError('Please choose a date.')
      return
    }

    const finalCategory =
      category === AUTO_CATEGORY ? detectExpenseCategory(trimmedTitle) : category

    onAddExpense({
      id: Date.now(),
      type,
      title: trimmedTitle,
      amount: parsedAmount,
      category: normalizeCategory(finalCategory),
      description: description.trim(),
      monthKey: getMonthKeyFromDate(date),
      createdAt: date,
    })

    setError('')
    setTitle('')
    setAmount('')
    setDescription('')
    setCategory(getDefaultCategory(type))
    setDate(getTodayDate())
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-8 rounded-2xl border border-slate-700/80 bg-slate-800/60 p-5 shadow-lg shadow-black/20 sm:p-6"
    >
      <h2 className="mb-1 text-xl font-bold tracking-tight text-white">
        Add {isIncome ? 'income' : 'expense'}
      </h2>
      <p className="mb-4 text-sm font-medium text-slate-300">
        Saved for {savedMonthLabel || 'the chosen date'}
      </p>

      <div
        className="mb-4 grid grid-cols-2 gap-2 rounded-xl border border-slate-700 bg-slate-900 p-1"
        role="group"
        aria-label="Transaction type"
      >
        {[
          { value: TRANSACTION_TYPES.EXPENSE, label: 'Expense', active: 'bg-red-500/80' },
          { value: TRANSACTION_TYPES.INCOME, label: 'Income', active: 'bg-emerald-500/80' },
        ].map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={type === option.value}
            onClick={() => handleTypeChange(option.value)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-violet-400 ${
              type === option.value
                ? `${option.active} text-white`
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="title" className={labelClass}>
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={isIncome ? 'e.g. Monthly stipend' : 'e.g. Coffee, Books'}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="amount" className={labelClass}>
            Amount (₹)
          </label>
          <input
            id="amount"
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            inputMode="decimal"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="category" className={labelClass}>
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={inputClass}
          >
            {!isIncome && <option value={AUTO_CATEGORY}>Auto-detect from title</option>}
            {getCategoriesForType(type).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="date" className={labelClass}>
            Date
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="description" className={labelClass}>
            Description <span className="text-slate-500">(optional)</span>
          </label>
          <textarea
            id="description"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a note..."
            className={inputClass}
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="mt-5 w-full rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white transition hover:bg-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2 focus:ring-offset-slate-900 sm:w-auto sm:px-8"
      >
        Add {isIncome ? 'income' : 'expense'}
      </button>
    </form>
  )
}

export default ExpenseForm
