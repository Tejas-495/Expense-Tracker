import { formatInr } from '../utils/formatCurrency'

function SummaryCard({ label, amount, valueClass }) {
  return (
    <div className="rounded-2xl border border-slate-700/80 bg-slate-800/60 px-4 py-4 shadow-lg shadow-black/20 sm:px-5 sm:py-5">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
        {label}
      </p>
      <p className={`mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl ${valueClass}`}>
        {formatInr(amount)}
      </p>
    </div>
  )
}

function Header({ totals, monthKey, monthLabel, onMonthChange }) {
  return (
    <header className="mb-8 text-center">
      <img
        src="/hisab-kitab-logo.svg"
        alt="Hisab Kitab logo"
        className="mx-auto mb-3 h-14 w-14 rounded-2xl border border-violet-500/40 bg-slate-900/80 p-1.5 shadow-lg shadow-black/30"
      />
      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-violet-400">
        Hisab Kitab
      </p>
      <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
        Your spending
      </h1>
      <p className="mt-2 text-sm font-medium text-slate-300">{monthLabel}</p>
      <label className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-slate-400">
        Month
        <input
          type="month"
          value={monthKey}
          onChange={(e) => e.target.value && onMonthChange(e.target.value)}
          className="rounded-xl border border-slate-600 bg-slate-900 px-2.5 py-1 text-xs text-white focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/30"
        />
      </label>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <SummaryCard
          label="Total income"
          amount={totals.income}
          valueClass="text-emerald-400"
        />
        <SummaryCard
          label="Total expenses"
          amount={totals.expenses}
          valueClass="text-red-400"
        />
        <SummaryCard
          label="Net balance"
          amount={totals.balance}
          valueClass={totals.balance < 0 ? 'text-red-400' : 'text-emerald-400'}
        />
      </div>
    </header>
  )
}

export default Header
