export const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense',
}

/** Old records have no type, so they count as expenses. */
export function getTransactionType(transaction) {
  return transaction.type === TRANSACTION_TYPES.INCOME
    ? TRANSACTION_TYPES.INCOME
    : TRANSACTION_TYPES.EXPENSE
}

export function calculateTotals(transactions) {
  let income = 0
  let expenses = 0

  for (const transaction of transactions) {
    if (getTransactionType(transaction) === TRANSACTION_TYPES.INCOME) {
      income += transaction.amount
    } else {
      expenses += transaction.amount
    }
  }

  return { income, expenses, balance: income - expenses }
}
