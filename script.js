
let transactions = JSON.parse(
    localStorage.getItem("transactions") || "[]"
);

function addTransaction() {
    let description = document.getElementById("description").value;
    let amount = Number(document.getElementById("amount").value);
    let type = document.getElementById("type").value;

    if (description.trim() === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a description and valid amount!");
        return;
    }

    transactions.push({
        description: description,
        amount: amount,
        type: type
    });

    localStorage.setItem("transactions", JSON.stringify(transactions));

    document.getElementById("description").value = "";
    document.getElementById("amount").value = "";

    displayTransactions();
}

function displayTransactions() {
    let income = 0;
    let expenses = 0;

    let list = document.getElementById("transactionList");
    list.innerHTML = "";

    transactions.forEach((item, index) => {
        if (item.type === "income") {
            income += item.amount;
        } else {
            expenses += item.amount;
        }

        list.innerHTML += `
            <li>
                ${item.description} - Rs. ${item.amount}
                <button onclick="deleteTransaction(${index})">
                    Delete
                </button>
            </li>
        `;
    });

    document.getElementById("income").textContent = income;
    document.getElementById("expenses").textContent = expenses;
    document.getElementById("balance").textContent = income - expenses;
}

function deleteTransaction(index) {
    transactions.splice(index, 1);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    displayTransactions();
}

displayTransactions();
