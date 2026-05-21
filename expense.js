
const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");

const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");
const categoryEl = document.getElementById("category");

const incomeBtn = document.getElementById("incomeBtn");
const expenseBtn = document.getElementById("expenseBtn");
const addBtn = document.getElementById("addBtn");

const searchEl = document.getElementById("search");
const filterCategoryEl = document.getElementById("filterCategory");

const transactionsCard = document.getElementById("transactionsCard");
const transactionList = document.createElement("div");
transactionList.id = "transactionList";

transactionsCard.appendChild(transactionList);

let transactions = [];
let selectedType = "income";

incomeBtn.onclick = selectIncome;
expenseBtn.onclick = selectExpense;
addBtn.onclick = addTransaction;
searchEl.oninput = showTransactions;
filterCategoryEl.onchange = showTransactions;

function selectIncome() {
    selectedType = "income";
}

function selectExpense() {
    selectedType = "expense";
}

function addTransaction() {
    const description = descriptionEl.value.trim();
    const amount = parseFloat(amountEl.value);
    const category = categoryEl.value;

    if (description === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        category: category,
        type: selectedType
    };

    transactions.push(transaction);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    descriptionEl.value = "";
    amountEl.value = "";

    updateSummary();
    showTransactions();
}

function updateSummary() {
    let totalIncome = 0;
    let totalExpense = 0;

    for (let i = 0; i < transactions.length; i++) {
        if (transactions[i].type === "income") {
            totalIncome = totalIncome + transactions[i].amount;
        } else {
            totalExpense = totalExpense + transactions[i].amount;
        }
    }

    const balance = totalIncome - totalExpense;

    balanceEl.textContent = "₹" + balance.toFixed(2);
    incomeEl.textContent = "₹" + totalIncome.toFixed(2);
    expenseEl.textContent = "₹" + totalExpense.toFixed(2);
}

function showTransactions() {
    transactionList.innerHTML = "";

    const searchText = searchEl.value.toLowerCase();
    const selectedCategory = filterCategoryEl.value;

    for (let i = 0; i < transactions.length; i++) {
        const transaction = transactions[i];

        const searchMatch =
            transaction.description.toLowerCase().includes(searchText);

        const categoryMatch =
            selectedCategory === "All" ||
            transaction.category === selectedCategory;

        if (!searchMatch || !categoryMatch) {
            continue;
        }

        const div = document.createElement("div");

        div.innerHTML =
            transaction.description +
            " - ₹" +
            transaction.amount.toFixed(2);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = " Delete";

        deleteBtn.onclick = function () {
            deleteTransaction(transaction.id);
        };

        div.appendChild(deleteBtn);
        transactionList.appendChild(div);
    }

    if (transactionList.innerHTML === "") {
        transactionList.innerHTML = "<p>No transactions found.</p>";
    }
}

    {transactions = newTransactions;

    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateSummary();
    showTransactions();
}

function loadTransactions() {
    const savedData = localStorage.getItem("transactions");

    if (savedData) {
        transactions = JSON.parse(savedData);
    }
}

loadTransactions();
updateSummary();
showTransactions();