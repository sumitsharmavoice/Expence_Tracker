import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  budget: 0,
  isLoading: false,
  error: null,
};

const expenseSlice = createSlice({
  name: 'expenses',
  initialState,
  reducers: {
    addExpense: (state, action) => {
      const newExpense = {
        id: `exp_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        ...action.payload,
        createdAt: new Date().toISOString(),
      };
      state.items.unshift(newExpense);
    },
    deleteExpense: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setBudget: (state, action) => {
      state.budget = Number(action.payload);
    },
  },
});

export const { addExpense, deleteExpense, setLoading, setBudget } = expenseSlice.actions;

// Selectors
export const selectTotalExpenses = (state) => 
  state.expenses.items.reduce((sum, item) => sum + Number(item.amount), 0);

export const selectExpenses = (state) => state.expenses.items;
export const selectBudget = (state) => state.expenses.budget;

export const selectRemainingBudget = (state) => {
  const total = selectTotalExpenses(state);
  const budget = selectBudget(state) || 0;
  return budget - total;
};

export default expenseSlice.reducer;
