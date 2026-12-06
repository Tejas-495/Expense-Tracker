import ExpenseCard from './ExpenseCard'
import { TRANSACTION_TYPES, getTransactionType } from '../utils/transactions'

function ExpenseGroup({ title, titleClass, items, categories, handlers }) {
  if (items.length === 0) {
    return null
  }

  return (
    <section className="mb-8">
      <h3 className={`mb-3 text-lg font-bold tracking-tight ${titleClass}`}>
        {title} ({items.length})
      </h3>
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((expense) => (
          <li key={expense.id}>
            <ExpenseCard
              expense={expense}
              categories={categories}
              onUpdateCategory={handlers.onUpdateExpenseCategory}
              onAddAmount={handlers.onAddToExpense}
              onDelete={handlers.onDeleteExpense}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

function ExpenseList({
  expenses,
  monthLabel,
  incomeCategories,
  expenseCategories,
  onUpdateExpenseCategory,
  onAddToExpense,
  onDeleteExpense,
}) {
  if (expenses.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-600 bg-slate-800/30 py-12 text-center text-slate-400">
        No matching transactions for {monthLabel}. Try changing your filters.
      </p>
    )
  }

  const handlers = { onUpdateExpenseCategory, onAddToExpense, onDeleteExpense }
  const incomeItems = expenses.filter(
    (item) => getTransactionType(item) === TRANSACTION_TYPES.INCOME,
  )
  const expenseItems = expenses.filter(
    (item) => getTransactionType(item) === TRANSACTION_TYPES.EXPENSE,
  )

  return (
    <section>
      <h2 className="mb-4 text-xl font-bold tracking-tight text-white">
        {monthLabel} ({expenses.length})
      </h2>
      <ExpenseGroup
        title="Income"
        titleClass="text-emerald-400"
        items={incomeItems}
        categories={incomeCategories}
        handlers={handlers}
      />
      <ExpenseGroup
        title="Expenses"
        titleClass="text-red-400"
        items={expenseItems}
        categories={expenseCategories}
        handlers={handlers}
      />
    </section>
  )
}

export default ExpenseList
