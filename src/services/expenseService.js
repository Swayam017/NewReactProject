import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
} from "firebase/firestore";

// Add a new expense to Firestore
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

  const docRef = await addDoc(expensesRef, {
    amount: Number(expenseData.amount),
    description: expenseData.description.trim(),
    category: expenseData.category,
    createdAt: serverTimestamp(),
  });

  // Reaching here means Firestore successfully saved the document.
  return {
    id: docRef.id,
    amount: Number(expenseData.amount),
    description: expenseData.description.trim(),
    category: expenseData.category,
    createdAt: new Date(),
  };
};

// Get all expenses belonging to the logged-in user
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

  const expenses = querySnapshot.docs.map((expenseDoc) => ({
    id: expenseDoc.id,
    ...expenseDoc.data(),
  }));

  // Show newest expenses first
  expenses.sort((a, b) => {
    const dateA = a.createdAt?.toMillis?.() || 0;
    const dateB = b.createdAt?.toMillis?.() || 0;

    return dateB - dateA;
  });

  return expenses;
};
