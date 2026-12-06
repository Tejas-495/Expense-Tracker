import { initialExpenses } from '../data/initialExpenses'
import { detectExpenseCategory, isValidCategory, normalizeCategory } from './category'
import { getMonthKeyFromDate, getTodayDate } from './month'
import { TRANSACTION_TYPES, getTransactionType } from './transactions'

const STORAGE_KEY = 'expense-tracker-expenses'
// Untouched copy of the user's original data, written once before any migration
const BACKUP_KEY = 'expense-tracker-expenses-backup'
const MONTH_KEY_PATTERN = /^\d{4}-\d{2}$/
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

function getCreatedAtFromLegacyId(id) {
  if (typeof id === 'number' && Number.isFinite(id) && id > 1_000_000_000_000) {
    const date = new Date(id)
    if (!Number.isNaN(date.getTime())) {
      return date.toISOString().split('T')[0]
    }
  }

  return getTodayDate()
}

function migrateExpense(expense) {
  if (
    expense &&
    typeof expense.id === 'number' &&
    typeof expense.title === 'string' &&
    typeof expense.amount === 'number' &&
    expense.amount > 0
  ) {
    // Old records have no type, so they are treated as expenses
    const type = getTransactionType(expense)

    const createdAt =
      typeof expense.createdAt === 'string' && DATE_PATTERN.test(expense.createdAt)
        ? expense.createdAt
        : getCreatedAtFromLegacyId(expense.id)

    const monthKey =
      typeof expense.monthKey === 'string' && MONTH_KEY_PATTERN.test(expense.monthKey)
        ? expense.monthKey
        : getMonthKeyFromDate(createdAt)

    const fallbackCategory =
      type === TRANSACTION_TYPES.INCOME ? 'Other' : detectExpenseCategory(expense.title)
    const category =
      typeof expense.category === 'string' && isValidCategory(expense.category)
        ? normalizeCategory(expense.category)
        : normalizeCategory(fallbackCategory)

    const description =
      typeof expense.description === 'string' ? expense.description : ''

    return { ...expense, type, monthKey, category, createdAt, description }
  }
  return null
}

function migrateAll(list) {
  return list.map(migrateExpense).filter(Boolean)
}

function backupOriginalData(rawValue) {
  try {
    if (localStorage.getItem(BACKUP_KEY) === null) {
      localStorage.setItem(BACKUP_KEY, rawValue)
    }
  } catch {
    // Backup is best-effort; never block the app
  }
}

export function loadExpenses() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return migrateAll(initialExpenses)

    // Keep the user's original data safe before anything is migrated or re-saved
    backupOriginalData(stored)

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) return migrateAll(initialExpenses)

    return migrateAll(parsed)
  } catch {
    return migrateAll(initialExpenses)
  }
}

export function saveExpenses(expenses) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
}
