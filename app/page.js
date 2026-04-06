'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from "@/components/Sidebar";
import Summary from "@/components/Summary";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import { Sparkles, Calendar, Plus } from "lucide-react";

export default function Home() {
  const [activeView, setActiveView] = useState('dashboard');

  const pageTitle =
    activeView === 'dashboard' ? 'Portfolio' :
      activeView === 'add' ? 'New Entry' :
        'Ledger';

  return (
    <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors duration-500 overflow-x-hidden">

      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      <main className="flex-1 lg:pl-64 xl:pl-72 pt-14 lg:pt-0 pb-28 lg:pb-0">
        <div className="mx-auto max-w-5xl w-full px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 flex flex-col min-h-[calc(100vh-3.5rem)] lg:min-h-screen">

          <header className="flex items-center justify-between mb-7 sm:mb-10">
            <motion.div
              key={activeView}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="flex flex-col gap-1"
            >
              <div className="flex items-center gap-1.5">
                <Calendar className="h-3 w-3 text-zinc-400" />
                <span className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.22em] leading-none">
                  {new Date().toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 uppercase leading-tight">
                {pageTitle}
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="hidden sm:flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-white/[0.05] shadow-sm cursor-default select-none"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
              <span className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                Active Tier
              </span>
            </motion.div>
          </header>

          <div className="flex-1">
            <AnimatePresence mode="wait">

              {activeView === 'dashboard' && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                  className="space-y-8 sm:space-y-10"
                >
                  <Summary />

                  <div className="space-y-5">
                    <div className="flex items-center justify-between px-1">
                      <h2 className="text-[9px] font-black uppercase tracking-[0.3em] text-zinc-400">
                        Recent Ledger
                      </h2>
                      <button
                        onClick={() => setActiveView('add')}
                        className="group flex items-center gap-1.5 text-[9px] font-black text-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors uppercase tracking-[0.12em] active:scale-95"
                      >
                        <Plus className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-90" />
                        Quick Entry
                      </button>
                    </div>
                    <ExpenseList />
                  </div>
                </motion.div>
              )}

              {activeView === 'add' && (
                <motion.div
                  key="add"
                  initial={{ opacity: 0, scale: 0.98, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, y: -8 }}
                  transition={{ duration: 0.35, ease: 'circOut' }}
                  className="max-w-2xl mx-auto w-full"
                >
                  <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-zinc-100 dark:border-white/[0.05] bg-white dark:bg-zinc-900/60 p-6 sm:p-10 shadow-xl shadow-zinc-200/50 dark:shadow-none">
                    <ExpenseForm onSuccess={() => setActiveView('dashboard')} />
                  </div>
                </motion.div>
              )}

              {activeView === 'history' && (
                <motion.div
                  key="history"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                >
                  <ExpenseList />
                </motion.div>
              )}

            </AnimatePresence>
          </div>

          <footer className="mt-12 sm:mt-16 pt-6 border-t border-zinc-100 dark:border-white/[0.04]">
            <div className="flex items-center justify-center gap-8 sm:gap-12 mb-4 opacity-20">
              {['Secure', 'Atomic', 'Bespoke'].map((word) => (
                <span key={word} className="text-[8px] font-black uppercase tracking-[0.4em] text-zinc-500">
                  {word}
                </span>
              ))}
            </div>
            <p className="text-[8px] font-black uppercase tracking-[0.35em] text-zinc-400 dark:text-zinc-700 text-center">
              &copy; 2026 SpendWise Dynamics &bull; Local Ledger
            </p>
          </footer>

        </div>
      </main>
    </div>
  );
}