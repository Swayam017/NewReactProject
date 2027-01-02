
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import {
  addExpense,
  getExpenses,
  deleteExpense,
  updateExpense,
} from "../services/expenseService";

// Fetch all expenses
export const fetchExpenses = createAsyncThunk(
  "expenses/fetchExpenses",
  async (uid, thunkAPI) => {
    try {
      return await getExpenses(uid);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Add a new expense
export const createExpense = createAsyncThunk(
  "expenses/createExpense",
  async ({ uid, expenseData }, thunkAPI) => {
    try {
      return await addExpense(uid, expenseData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Delete an expense
export const removeExpense = createAsyncThunk(
  "expenses/removeExpense",
  async ({ uid, expenseId }, thunkAPI) => {
    try {
      await deleteExpense(uid, expenseId);
      return expenseId;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// Update an expense
export const editExpense = createAsyncThunk(
  "expenses/editExpense",
  async ({ uid, expenseId, expenseData }, thunkAPI) => {
    try {
      await updateExpense(uid, expenseId, expenseData);

      return {
        id: expenseId,
        amount: Number(expenseData.amount),
        description: expenseData.description.trim(),
        category: expenseData.category,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  expenses: [],
  loading: false,
  error: null,
};

const expensesSlice = createSlice({
  name: "expenses",
  initialState,

  reducers: {
    clearExpenses: (state) => {
      state.expenses = [];
      state.error = null;
      state.loading = false;
    },
  },

  extraReducers: (builder) => {
    builder

      // Fetch expenses
      .addCase(fetchExpenses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchExpenses.fulfilled, (state, action) => {
        state.loading = false;
        state.expenses = action.payload;
      })

      .addCase(fetchExpenses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add expense
      .addCase(createExpense.pending, (state) => {
        state.error = null;
      })

      .addCase(createExpense.fulfilled, (state, action) => {
        state.expenses.unshift(action.payload);
      })

      .addCase(createExpense.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Delete expense
      .addCase(removeExpense.fulfilled, (state, action) => {
        state.expenses = state.expenses.filter(
          (expense) => expense.id !== action.payload
        );
      })

      .addCase(removeExpense.rejected, (state, action) => {
        state.error = action.payload;
      })

      // Update expense
      .addCase(editExpense.fulfilled, (state, action) => {
        const index = state.expenses.findIndex(
          (expense) => expense.id === action.payload.id
        );

        if (index !== -1) {
          state.expenses[index] = {
            ...state.expenses[index],
            ...action.payload,
          };
        }
      })

      .addCase(editExpense.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearExpenses } = expensesSlice.actions;

// Selectors
export const selectAllExpenses = (state) =>
  state.expenses.expenses;

export const selectTotalExpenses = (state) =>
  state.expenses.expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

export const selectIsPremiumEligible = (state) =>
  selectTotalExpenses(state) > 10000;

export default expensesSlice.reducer;
