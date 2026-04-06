'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setBudget, selectBudget } from '@/store/features/expenseSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Wallet, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function BudgetModal({ isOpen, onClose }) {
  const currentBudget = useSelector(selectBudget);
  const [value, setValue] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    if (isOpen) {
      setValue(currentBudget > 0 ? currentBudget.toString() : '');
    }
  }, [isOpen, currentBudget]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0) {
      dispatch(setBudget(numValue));
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-5 sm:p-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-950/40 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className={cn(
              "relative w-full max-w-lg overflow-hidden rounded-[2.5rem] sm:rounded-[3.5rem]",
              "bg-white dark:bg-zinc-950 p-7 sm:p-12 shadow-2xl transition-colors duration-500",
              "border border-zinc-100 dark:border-white/[0.04]"
            )}
          >
            <div className="flex items-center justify-between mb-8 sm:mb-10">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="p-2 sm:p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
                  <Wallet className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-50 uppercase tracking-tight">Set Capital</h3>
                  <p className="text-[9px] sm:text-[10px] font-bold text-zinc-400 uppercase tracking-widest mt-1">Monthly Threshold</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 hover:bg-zinc-200 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-500 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10">
              <div className="space-y-3 sm:space-y-4">
                <label className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 ml-1">Asset Amount ($)</label>
                <div className="relative group">
                  <div className="absolute left-5 sm:left-6 top-1/2 -translate-y-1/2 text-2xl sm:text-3xl font-black text-zinc-300 dark:text-zinc-800 transition-all group-focus-within:text-indigo-500">$</div>
                  <input
                    autoFocus
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className={cn(
                      "w-full h-14 sm:h-18 pl-12 sm:pl-14 pr-6 rounded-2xl sm:rounded-[2rem] text-2xl sm:text-3xl font-black outline-none transition-all duration-300 shadow-inner",
                      "bg-zinc-100 dark:bg-zinc-900 border border-transparent focus:border-indigo-500/20 focus:bg-white dark:focus:bg-zinc-800",
                      "text-zinc-900 dark:text-zinc-50 placeholder:text-zinc-200 dark:placeholder:text-zinc-800"
                    )}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2.5 sm:gap-3">
                <button
                  type="submit"
                  className={cn(
                    "w-full h-14 sm:h-16 rounded-xl sm:rounded-[2rem] bg-indigo-600 text-white font-black text-[10px] uppercase tracking-[0.3em] shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/30 active:scale-95 transition-all",
                    "flex items-center justify-center gap-2 px-8 touch-scale"
                  )}
                >
                  Finalize Threshold
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full h-12 rounded-xl text-zinc-400 text-[9px] font-black uppercase tracking-[0.2em] hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
                >
                  Discard
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
