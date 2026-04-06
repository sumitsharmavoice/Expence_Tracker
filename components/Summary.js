'use client';

import { useState } from 'react';
import { useSelector } from 'react-redux';
import {
  selectTotalExpenses,
  selectExpenses,
  selectBudget,
  selectRemainingBudget
} from '@/store/features/expenseSlice';
import { cn } from '@/lib/utils';
import { ArrowDownRight, PiggyBank, Plus } from 'lucide-react';
import BudgetModal from './BudgetModal';
import { motion } from 'framer-motion';

export default function Summary() {
  const total     = useSelector(selectTotalExpenses);
  const expenses  = useSelector(selectExpenses);
  const budget    = useSelector(selectBudget);
  const remaining = useSelector(selectRemainingBudget);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const usedPercent = budget > 0 ? Math.min((total / budget) * 100, 100) : 0;

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="summary-grid">

        {/* ── Total Spent ── */}
        <div className={cn(
          "summary-card-main",
          "relative overflow-hidden rounded-2xl",
          "bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-800 text-white",
          "shadow-lg shadow-indigo-500/20"
        )}>
          <div className="pointer-events-none absolute -top-8 -right-8 h-36 w-36 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-3">
            {/* Label */}
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-white/20 shrink-0">
                <ArrowDownRight className="h-3 w-3 text-white" />
              </div>
              <p className="text-[9px] font-black text-indigo-200 uppercase tracking-[0.22em]">
                Total Spent
              </p>
            </div>

            <h2 className="summary-amount">
              ${total.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}
            </h2>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[8px] font-bold uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-md">
                {expenses.length} {expenses.length === 1 ? 'Entry' : 'Entries'}
              </span>
              {budget > 0 && (
                <span className="text-[8px] font-bold uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-md">
                  {usedPercent.toFixed(0)}% used
                </span>
              )}
            </div>

            {budget > 0 && (
              <div className="flex flex-col gap-1.5 pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-bold uppercase tracking-widest text-indigo-200/60">
                    Budget Usage
                  </span>
                  <span className="text-[8px] font-bold uppercase tracking-widest text-indigo-200/60">
                    ${budget.toLocaleString()} limit
                  </span>
                </div>
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${usedPercent}%` }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className={cn(
                      "h-full rounded-full",
                      usedPercent >= 90 ? "bg-red-400"
                      : usedPercent >= 70 ? "bg-amber-300"
                      : "bg-white/60"
                    )}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div
          className="summary-card-balance relative overflow-hidden rounded-2xl flex flex-col gap-4"
          style={{
            background: 'var(--card)',
            border: '1px solid var(--border)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)'
          }}
        >
          <div className="pointer-events-none absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-indigo-500/5 blur-2xl" />

          <div className="relative z-10 flex items-center justify-between">
            <div
              className="p-2 rounded-xl shrink-0"
              style={{ background: 'rgba(113,113,122,0.15)' }}  /* zinc-500/15 — visible on both light/dark */
            >
              <PiggyBank className="h-4 w-4 text-zinc-400" />
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              aria-label="Set budget"
              className="relative flex-none flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-200 active:scale-95 overflow-hidden"
              style={{ background: 'rgba(113,113,122,0.15)' }}
            >
              <Plus className="h-3.5 w-3.5 flex-none pointer-events-none text-zinc-400" aria-hidden />
            </button>
          </div>

          <div className="relative z-10 flex flex-col gap-1 min-w-0">
            {budget > 0 ? (
              <>
                <p className="text-[8px] font-black uppercase tracking-[0.2em]"
                   style={{ color: 'var(--color-foreground)', opacity: 0.4 }}>
                  Remaining Balance
                </p>
                <h3
                  className="summary-amount"
                  style={{ color: remaining < 0 ? '#ef4444' : 'var(--color-foreground)' }}
                >
                  {remaining < 0 ? '-' : ''}$
                  {Math.abs(remaining).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </h3>
                {remaining < 0 && (
                  <p className="text-[8px] font-bold text-red-400 uppercase tracking-widest mt-1">
                    Over budget
                  </p>
                )}
              </>
            ) : (
              <>
                <p className="text-[8px] font-black uppercase tracking-[0.2em]"
                   style={{ color: 'var(--color-foreground)', opacity: 0.4 }}>
                  No budget set
                </p>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="text-[9px] font-black text-indigo-500 hover:text-indigo-400 uppercase tracking-widest transition-colors text-left mt-1 w-fit"
                >
                  Set a budget →
                </button>
              </>
            )}
          </div>
        </div>

      </div>

      <BudgetModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}