'use client';

import { useSelector } from 'react-redux';
import { selectExpenses } from '@/store/features/expenseSlice';
import { cn } from '@/lib/utils';
import ThemeToggle from './ThemeToggle';
import {
  LayoutGrid,
  PlusCircle,
  Receipt,
  Wallet,
  UserCircle
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function Sidebar({ activeView, onViewChange }) {
  const expenses = useSelector(selectExpenses);

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutGrid },
    { id: 'add', label: 'New Entry', icon: PlusCircle },
    { id: 'history', label: 'Records', icon: Receipt },
  ];

  return (
    <>
      <aside className={cn(
        "hidden lg:flex lg:flex-col",
        "fixed inset-y-0 left-0 z-30 w-64 xl:w-72",
        "bg-white dark:bg-zinc-950",
        "border-r border-zinc-100 dark:border-white/[0.05]",
        "shadow-[1px_0_0_0_rgba(0,0,0,0.03)]"
      )}>

        <div className="flex items-center gap-3.5 px-7 pt-10 pb-10">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-500/30">
            <Wallet className="h-5 w-5 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-base font-black tracking-tight uppercase leading-none text-zinc-900 dark:text-zinc-50">
              SpendWise
            </h1>
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-[0.2em] mt-0.5 block">
              Alpha
            </span>
          </div>
        </div>

        <p className="px-7 mb-2 text-[9px] font-black text-zinc-300 dark:text-zinc-600 uppercase tracking-[0.25em]">
          Navigation
        </p>

        <nav className="flex-1 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={cn(
                  "relative flex w-full items-center gap-3.5 rounded-2xl px-4 py-3.5",
                  "text-xs font-bold uppercase tracking-[0.15em]",
                  "transition-all duration-200 group/nav",
                  isActive
                    ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                    : "text-zinc-500 dark:text-zinc-500 hover:bg-zinc-50 dark:hover:bg-white/[0.04] hover:text-zinc-900 dark:hover:text-zinc-100"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebarAccent"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-indigo-500 rounded-r-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <Icon className={cn(
                  "h-4 w-4 shrink-0 transition-opacity duration-200",
                  isActive ? "opacity-100" : "opacity-40 group-hover/nav:opacity-70"
                )} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-3 pb-8 space-y-3">
          <div className="px-4 py-3 rounded-2xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-100 dark:border-white/[0.04]">
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-3 px-4 py-3.5 rounded-2xl border border-zinc-100 dark:border-white/[0.04] bg-zinc-50/50 dark:bg-white/[0.02]">
            <UserCircle className="h-8 w-8 shrink-0 text-zinc-300 dark:text-zinc-700" />
            <div>
              <p className="text-[10px] font-black text-zinc-900 dark:text-zinc-100 uppercase tracking-widest leading-none">
                User
              </p>
              <p className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest mt-1">
                Standard Plan
              </p>
            </div>
          </div>
        </div>
      </aside>

      <header className={cn(
        "lg:hidden fixed top-0 inset-x-0 z-40",
        "flex items-center justify-between",
        "px-5 h-14",
        "bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl",
        "border-b border-zinc-100 dark:border-white/[0.05]"
      )}>
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-600 shadow-md shadow-indigo-500/30">
            <Wallet className="h-4 w-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-sm font-black text-zinc-900 dark:text-zinc-50 uppercase tracking-tight">
            SpendWise
          </span>
        </div>
        <div className="scale-90 origin-right">
          <ThemeToggle />
        </div>
      </header>


      <nav className={cn(
        "lg:hidden",
        "fixed bottom-4 left-4 right-4 z-40",
        "flex items-center",
        "rounded-[2rem]",
        "bg-white/85 dark:bg-zinc-900/90 backdrop-blur-2xl",
        "border border-zinc-200/80 dark:border-white/[0.08]",
        "shadow-[0_8px_40px_-10px_rgba(0,0,0,0.15)] dark:shadow-[0_8px_40px_-10px_rgba(0,0,0,0.5)]",
        "px-2 py-2 gap-1"
      )}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "relative flex flex-1 flex-col items-center justify-center gap-1",
                "py-2.5 rounded-[1.5rem]",
                "transition-all duration-300 active:scale-95",
                isActive
                  ? "text-indigo-600 dark:text-indigo-400"
                  : "text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="mobileActivePill"
                  className="absolute inset-x-1 inset-y-1 rounded-[1.25rem] bg-indigo-50 dark:bg-indigo-500/15 -z-10"
                  transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
                />
              )}
              <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[8px] font-black uppercase tracking-[0.08em] leading-none">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}