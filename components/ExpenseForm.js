'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addExpense } from '@/store/features/expenseSlice';
import { cn } from '@/lib/utils';
import { Utensils, Car, ShoppingBag, HelpCircle, Check, Loader2 } from 'lucide-react';

const CATEGORIES = [
  { label: 'Food & Dining', value: 'fnb', icon: Utensils, color: 'text-orange-500 bg-orange-500/10 border-orange-500/20' },
  { label: 'Transport', value: 'transport', icon: Car, color: 'text-blue-500 bg-blue-500/10 border-blue-500/20' },
  { label: 'Shopping', value: 'shopping', icon: ShoppingBag, color: 'text-purple-500 bg-purple-500/10 border-purple-500/20' },
  { label: 'Other', value: 'other', icon: HelpCircle, color: 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20' },
];

export default function ExpenseForm({ onSuccess }) {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('fnb');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!description.trim()) {
      setError('Label required');
      return;
    }

    const val = parseFloat(amount);
    if (!amount || val <= 0 || isNaN(val)) {
      setError('Invalid amount');
      return;
    }

    setIsSubmitting(true);
    
    setTimeout(() => {
      dispatch(addExpense({
        description: description.trim(),
        amount: val,
        category,
      }));
      setDescription('');
      setAmount('');
      setIsSubmitting(false);
      if (onSuccess) onSuccess();
    }, 600);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
      <div>
        <h3 className="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight uppercase leading-none">New Record</h3>
        <p className="text-[10px] font-bold text-zinc-400 mt-2 uppercase tracking-widest leading-none">Journal Entry Metadata</p>
      </div>

      {error && (
        <div className="p-3.5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-bold uppercase tracking-wider">
          {error}
        </div>
      )}

      <div className="space-y-5 sm:space-y-6">
        <div className="space-y-2">
          <label className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">Title</label>
          <input
            type="text"
            placeholder="Coffee, Fuel, etc."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={cn(
              "w-full h-11 sm:h-14 px-5 rounded-xl sm:rounded-2xl text-sm font-bold transition-all duration-300 outline-none",
              "bg-zinc-100 dark:bg-zinc-900 border border-transparent focus:border-indigo-500/30 focus:bg-white dark:focus:bg-zinc-800 shadow-sm",
              "text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
            )}
          />
        </div>

        <div className="space-y-2">
          <label className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">Sum ($)</label>
          <input
            type="number"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={cn(
              "w-full h-11 sm:h-14 px-5 rounded-xl sm:rounded-2xl text-sm font-bold transition-all duration-300 outline-none",
              "bg-zinc-100 dark:bg-zinc-900 border border-transparent focus:border-indigo-500/30 focus:bg-white dark:focus:bg-zinc-800 shadow-sm",
              "text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400"
            )}
          />
        </div>

        <div className="space-y-3">
          <label className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 ml-1">Classification</label>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const selected = category === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setCategory(cat.value)}
                  className={cn(
                    "flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3 px-3 py-3 sm:py-4 rounded-xl sm:border border-zinc-100 dark:border-white/5 text-left transition-all duration-300 touch-scale",
                    selected 
                      ? cn(cat.color, "ring-2 ring-current ring-offset-2 dark:ring-offset-zinc-950 shadow-md") 
                      : "bg-white dark:bg-zinc-900/50 text-zinc-400 hover:border-zinc-200 dark:hover:border-white/10"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest leading-none text-center sm:text-left">{cat.label}</span>
                  {selected && <Check className="hidden sm:block ml-auto h-3 w-3" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={cn(
          "w-full h-14 sm:h-16 rounded-xl sm:rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.3em] transition-all duration-300 touch-scale",
          "bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 hover:shadow-indigo-600/30 hover:-translate-y-0.5",
          "disabled:opacity-50 disabled:translate-y-0 disabled:shadow-none"
        )}
      >
        {isSubmitting ? (
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 animate-spin" />
            Finalizing...
          </div>
        ) : (
          "Confirm Transaction"
        )}
      </button>
    </form>
  );
}
