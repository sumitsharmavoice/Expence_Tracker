'use client';

import { useState } from 'react';
import { useSelector } from 'react-redux';
import { selectTotalExpenses, selectExpenses, selectBudget, selectRemainingBudget } from '@/store/features/expenseSlice';
import { cn } from '@/lib/utils';
import { ArrowDownRight, PiggyBank, Plus } from 'lucide-react';
import BudgetModal from './BudgetModal';
import { motion } from 'framer-motion';

export default function Summary() {
  const total = useSelector(selectTotalExpenses);
  const expenses = useSelector(selectExpenses);
  const budget = useSelector(selectBudget);
  const remaining = useSelector(selectRemainingBudget);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const usedPercent = budget > 0 ? Math.min((total / budget) * 100, 100) : 0;

  return (
    <div className="flex flex-col gap-5 sm:gap-8">
      <div className="grid gap-4 sm:gap-6 sm:grid-cols-3">
        <div className={cn(
          "sm:col-span-2 relative overflow-hidden rounded-[2rem] sm:rounded-[3rem] p-5 sm:p-10",
          "bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 text-white shadow-2xl shadow-indigo-500/10"
        )}>
          <div className="relative z-10 flex flex-col md:flex-row md:items-end md:justify-between h-full gap-5 sm:gap-8">
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-white/10 backdrop-blur-md">
                  <ArrowDownRight className="h-4 w-4 text-indigo-100" />
                </div>
                <p className="text-[9px] sm:text-[10px] font-black text-indigo-200 uppercase tracking-[0.2em] sm:tracking-[0.3em]">
                  Portfolio Outflow
                </p>
              </div>
              <div>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter leading-none">
                  ${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h2>
                <div className="flex items-center gap-2 mt-3 sm:mt-4">
                  <span className="text-[8px] sm:text-[9px] font-bold text-indigo-100 uppercase tracking-widest bg-white/10 px-2.5 py-1 rounded-lg">
                    {expenses.length} Entries
                  </span>
                  {budget > 0 && (
                    <span className="text-[8px] sm:text-[9px] font-bold text-indigo-100 uppercase tracking-widest bg-white/10 px-2.5 py-1 rounded-lg">
                      {usedPercent.toFixed(0)}% Cap
                    </span>
                  )}
                </div>
              </div>
            </div>

            {budget > 0 && (
              <div className="flex flex-col gap-2 w-full md:w-40 mr-1 opacity-90">
                <div className="flex items-center justify-between text-[8px] font-bold uppercase tracking-widest text-indigo-100/60">
                  <span>Usage</span>
                  <span>${budget.toLocaleString()} Limit</span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${usedPercent}%` }}
                    className="h-full bg-indigo-300"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-white/05 blur-3xl pointer-events-none" />
        </div>

        <div className={cn(
          "flex flex-col justify-between rounded-[2rem] sm:rounded-[3rem] p-5 sm:p-10 relative overflow-hidden group touch-scale",
          "bg-white dark:bg-zinc-900/50 border border-zinc-100 dark:border-white/[0.04] shadow-sm transition-all duration-500 hover:shadow-xl hover:shadow-indigo-500/5"
        )}>
          <div className="relative z-10 flex flex-col gap-4 sm:gap-6">
            <div className="flex items-center justify-between">
              <div className="p-2 rounded-xl bg-zinc-50 dark:bg-white/5 text-zinc-400">
                <PiggyBank className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="group flex items-center justify-center h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-zinc-100 dark:bg-white/5 text-zinc-400 dark:text-zinc-500 hover:text-indigo-500 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-all active:scale-90"
              >
                <Plus className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
              </button>
            </div>

            {budget > 0 ? (
              <div className="space-y-1">
                <p className="text-[9px] sm:text-[10px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em]">Liquid Balance</p>
                <h3 className={cn(
                  "text-2xl sm:text-3xl lg:text-4xl font-black tracking-tighter leading-none",
                  remaining < 0 ? "text-red-500" : "text-zinc-900 dark:text-zinc-50"
                )}>
                  ${remaining.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </h3>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em]">Capital Control</p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="text-[9px] font-black text-indigo-500 uppercase tracking-widest hover:text-indigo-600 transition-colors"
                >
                  Initialize &rarr;
                </button>
              </div>
            )}
          </div>

          <div className="absolute -bottom-10 -right-10 h-24 w-24 rounded-full bg-indigo-500/03 blur-xl" />
        </div>
      </div>

      <BudgetModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}






