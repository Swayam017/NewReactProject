export const downloadExpensesCSV = (expenses) => {
  if (!expenses || expenses.length === 0) {
    alert("No expenses available to download.");
    return;
  }

  const headers = [
    "Amount",
    "Description",
    "Category",
    "Date",
  ];

  const escapeCSV = (value) => {
    const text = String(value ?? "");

    return `"${text.replace(/"/g, '""')}"`;
  };

  const rows = expenses.map((expense) => {
    let date = "";

    if (expense.createdAt) {
      const parsedDate = new Date(expense.createdAt);

      if (!Number.isNaN(parsedDate.getTime())) {
        date = parsedDate.toLocaleDateString("en-IN");
      }
    }

    return [
      expense.amount,
      expense.description,
      expense.category,
      date,
    ].map(escapeCSV);
  });

  const csvContent = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) => row.join(",")),
  ].join("\n");

  // BOM helps spreadsheet applications display text correctly.
  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = "my-expenses.csv";

  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
