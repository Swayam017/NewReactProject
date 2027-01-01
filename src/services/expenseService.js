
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

  const expensesRef = collection(db, "users", uid, "expenses");

  const docRef = await addDoc(expensesRef, {
    amount: Number(expenseData.amount),
    description: expenseData.description.trim(),
    category: expenseData.category,
    createdAt: serverTimestamp(),
  });

  return {
    id: docRef.id,
    amount: Number(expenseData.amount),
    description: expenseData.description.trim(),
    category: expenseData.category,
    createdAt: new Date(),
  };
};

// Get all expenses
export const getExpenses = async (uid) => {
  if (!uid) {
    throw new Error("User is not authenticated.");
  }

  const expensesRef = collection(db, "users", uid, "expenses");

  const querySnapshot = await getDocs(expensesRef);

  const expenses = querySnapshot.docs.map((expenseDoc) => ({
    id: expenseDoc.id,
    ...expenseDoc.data(),
  }));

  expenses.sort((a, b) => {
    const dateA = a.createdAt?.toMillis?.() || 0;
    const dateB = b.createdAt?.toMillis?.() || 0;
    return dateB - dateA;
  });

  return expenses;
};

// Delete expense
export const deleteExpense = async (uid, expenseId) => {
  if (!uid || !expenseId) {
    throw new Error("User or expense ID is missing.");
  }

  const expenseRef = doc(db, "users", uid, "expenses", expenseId);

  await deleteDoc(expenseRef);

  console.log("Expense successfuly deleted");
};

// Update expense
export const updateExpense = async (uid, expenseId, expenseData) => {
  if (!uid || !expenseId) {
    throw new Error("User or expense ID is missing.");
  }

  const expenseRef = doc(db, "users", uid, "expenses", expenseId);

  await updateDoc(expenseRef, {
    amount: Number(expenseData.amount),
    description: expenseData.description.trim(),
    category: expenseData.category,
    updatedAt: serverTimestamp(),
  });
};
