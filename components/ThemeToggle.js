'use client';

import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-zinc-100 dark:bg-white/[0.03] border border-transparent dark:border-white/[0.06] animate-pulse">
        <div className="h-3 w-12 bg-zinc-200 dark:bg-white/5 rounded" />
        <div className="h-5 w-8 bg-zinc-200 dark:bg-white/5 rounded-full" />
      </div>
    );
  }

  const isDark = theme === 'dark';

  return (
    <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-4 sm:py-3 rounded-[1.25rem] bg-zinc-50 dark:bg-white/[0.02] border border-zinc-100 dark:border-white/[0.04]">
      <div className="flex flex-col">
        <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
          Mode
        </span>
        <span className="text-[10px] sm:text-xs font-bold text-zinc-900 dark:text-zinc-200 leading-none mt-0.5">
          {isDark ? 'Dark' : 'Light'}
        </span>
      </div>

      <button
        aria-label="Toggle Theme"
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        className={cn(
          "relative flex h-6 w-10 sm:h-7 sm:w-12 items-center rounded-full px-1 transition-colors duration-300 outline-none",
          isDark ? "bg-indigo-600" : "bg-zinc-200 dark:bg-white/10"
        )}
      >
        <motion.div
          layout
          className="flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-white shadow-md dark:shadow-none"
          animate={{ x: isDark ? (window.innerWidth < 640 ? 16 : 20) : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          {isDark ? (
            <Moon className="h-2.5 w-2.5 text-indigo-600" strokeWidth={3} />
          ) : (
            <Sun className="h-2.5 w-2.5 text-orange-500" strokeWidth={3} />
          )}
        </motion.div>
      </button>
    </div>
  );
}
