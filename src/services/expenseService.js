
import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  doc,
  deleteDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

// Add expense
export const addExpense = async (uid, expenseData) => {
  if (!uid) {
    throw new Error("User is not authenticated.");
  }

  const expensesRef = collection(
    db,
    "users",
    uid,
    "expenses"
  );

  const expense = {
    amount: Number(expenseData.amount),
    description: expenseData.description.trim(),
    category: expenseData.category,
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(expensesRef, expense);

  return {
    id: docRef.id,
    amount: expense.amount,
    description: expense.description,
    category: expense.category,
    createdAt: new Date().toISOString(),
  };
};

// Fetch expenses
export const getExpenses = async (uid) => {
  if (!uid) {
    throw new Error("User is not authenticated.");
  }

  const expensesRef = collection(
    db,
    "users",
    uid,
    "expenses"
  );

  const querySnapshot = await getDocs(expensesRef);

  const expenses = querySnapshot.docs.map((expenseDoc) => {
    const data = expenseDoc.data();

    return {
      id: expenseDoc.id,
      amount: Number(data.amount),
      description: data.description,
      category: data.category,
      createdAt:
        data.createdAt?.toDate?.().toISOString() ?? null,
    };
  });

  expenses.sort((a, b) => {
    return new Date(b.createdAt || 0) -
           new Date(a.createdAt || 0);
  });

  return expenses;
};

// Delete expense
export const deleteExpense = async (uid, expenseId) => {
  if (!uid || !expenseId) {
    throw new Error("User or expense ID is missing.");
  }

  const expenseRef = doc(
    db,
    "users",
    uid,
    "expenses",
    expenseId
  );

  await deleteDoc(expenseRef);
};

// Update expense
export const updateExpense = async (
  uid,
  expenseId,
  expenseData
) => {
  if (!uid || !expenseId) {
    throw new Error("User or expense ID is missing.");
  }

  const expenseRef = doc(
    db,
    "users",
    uid,
    "expenses",
    expenseId
  );

  await updateDoc(expenseRef, {
    amount: Number(expenseData.amount),
    description: expenseData.description.trim(),
    category: expenseData.category,
    updatedAt: serverTimestamp(),
  });
};
