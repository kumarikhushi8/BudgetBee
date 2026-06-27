const logoutButton = document.querySelector(".logout-button");
const expenseForm = document.querySelector(".expense-form");
const expenseNameInput = document.querySelector('.expense-form input[type="text"]');
const expenseAmountInput = document.querySelector('.expense-form input[type="number"]');
const addExpenseButton = document.querySelector(".expense-form button");
const searchInput = document.querySelector(".search input");
const totalExpenses = document.querySelector("#total-expenses");
const yearlyExpenses = document.querySelector(".yearly");
const monthlyExpenses = document.querySelector(".monthly");
const remainingBudget = document.querySelector(".remaining");
const expenseTableBody = document.querySelector(".history tbody");
const budgetInput = 2000;
const expenses = [];

logoutButton.addEventListener("click", function () {
    alert("Do you want to logout?");
});

addExpenseButton.addEventListener("click", function () {
    const expenseName = expenseNameInput.value.trim();
    const expenseAmount = Number(expenseAmountInput.value);

    if (!expenseName || Number.isNaN(expenseAmount) || expenseAmount <= 0) {
        return;
    }

    const expense = {
        date: new Date().toLocaleDateString(),
        name: expenseName,
        amount: expenseAmount,
    };

    expenses.push(expense);

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${expense.date}</td>
        <td>${expense.name}</td>
        <td>$${expense.amount}</td>
    `;

    expenseTableBody.appendChild(row);

    const totalAmount = expenses.reduce(function (sum, expense) {
        return sum + expense.amount;
    }, 0);

    totalExpenses.textContent = `$${totalAmount}`;
    yearlyExpenses.textContent = `$${totalAmount}`;
    monthlyExpenses.textContent = `$${totalAmount}`;
    remainingBudget.textContent = `$${budgetInput - totalAmount}`;

    expenseNameInput.value = "";
    expenseAmountInput.value = "";
});
