'use client';

import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { deleteExpense, selectExpenses } from '@/store/features/expenseSlice';
import { cn } from '@/lib/utils';
import { Trash2, Utensils, Car, ShoppingBag, HelpCircle, Inbox } from 'lucide-react';

const CATEGORY_MAP = {
  all: { label: 'All', icon: Inbox },
  fnb: { label: 'Food', icon: Utensils, color: 'text-orange-500 bg-orange-500/10' },
  transport: { label: 'Transport', icon: Car, color: 'text-blue-500 bg-blue-500/10' },
  shopping: { label: 'Shopping', icon: ShoppingBag, color: 'text-purple-500 bg-purple-500/10' },
  other: { label: 'Other', icon: HelpCircle, color: 'text-zinc-500 bg-zinc-500/10' },
};

export default function ExpenseList() {
  const [activeTab, setActiveTab] = useState('all');
  const expenses = useSelector(selectExpenses);
  const dispatch = useDispatch();

  const filteredExpenses = activeTab === 'all'
    ? expenses
    : expenses.filter(exp => exp.category === activeTab);

  return (
    <div className="space-y-5 pb-12">

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-1">
        <h3 className="text-sm font-black tracking-[0.4rem] text-zinc-400 uppercase">
          Ledger
        </h3>

        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar rounded-2xl bg-zinc-100 dark:bg-white/[0.03] border border-transparent dark:border-white/[0.06] p-1">
          {Object.entries(CATEGORY_MAP).map(([key, { label }]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={cn(
                "whitespace-nowrap shrink-0 rounded-xl px-3 sm:px-4 py-2 text-[8px] sm:text-[9px] font-black uppercase tracking-[0.15em] transition-all duration-200",
                activeTab === key
                  ? "bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-sm"
                  : "text-zinc-400 dark:text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredExpenses.length > 0 ? (
            filteredExpenses.map((expense) => {
              const cat = CATEGORY_MAP[expense.category] || CATEGORY_MAP.other;
              const Icon = cat.icon;

              return (
                <motion.div
                  layout
                  key={expense.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -40, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: 'circOut' }}
                  className={cn(
                    "group relative flex items-center justify-between",
                    "rounded-2xl sm:rounded-3xl",
                    "px-4 py-3 sm:px-5 sm:py-4",
                    "bg-white dark:bg-zinc-900/60",
                    "border border-zinc-100 dark:border-white/[0.05]",
                    "shadow-sm hover:shadow-md hover:border-indigo-500/20 dark:hover:bg-zinc-900/80",
                    "transition-all duration-200"
                  )}
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                    <div className={cn(
                      "flex shrink-0 items-center justify-center rounded-xl sm:rounded-2xl",
                      "h-10 w-10 sm:h-12 sm:w-12",
                      "transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6",
                      cat.color
                    )}>
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-black text-zinc-900 dark:text-zinc-100 tracking-tight truncate">
                        {expense.description}
                      </h4>
                      <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-zinc-400 mt-0.5">
                        {new Date(expense.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0 ml-3">
                    <p className="text-base sm:text-xl font-black text-zinc-900 dark:text-zinc-50 tracking-tighter">
                      -${expense.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </p>

                    <button
                      onClick={() => dispatch(deleteExpense(expense.id))}
                      className={cn(
                        "flex shrink-0 items-center justify-center rounded-xl",
                        "h-8 w-8 sm:h-9 sm:w-9",
                        "transition-all duration-200 outline-none active:scale-90",
                        "opacity-100 sm:opacity-0 sm:group-hover:opacity-100",
                        "sm:translate-x-2 sm:group-hover:translate-x-0",
                        "bg-zinc-100 dark:bg-white/[0.05] text-zinc-400",
                        "hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-500"
                      )}
                    >
                      <Trash2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-zinc-100 dark:border-white/[0.04] py-20"
            >
              <div className="h-16 w-16 rounded-full bg-zinc-50 dark:bg-white/[0.03] flex items-center justify-center mb-5 border border-zinc-100 dark:border-white/[0.05]">
                <Inbox className="h-7 w-7 text-zinc-300 dark:text-zinc-700" />
              </div>
              <p className="text-[9px] font-black text-zinc-400 dark:text-zinc-600 tracking-[0.4em] uppercase">
                Vault Empty
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}