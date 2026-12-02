const form = document.getElementById("expense-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const listEl = document.getElementById("expense-list");
const totalSpentEl = document.getElementById("total-spent");
const totalCountEl = document.getElementById("total-count");

let expenses = JSON.parse(localStorage.getItem("spendwise_expenses")) || [];

function saveAndRender() {
  localStorage.setItem("spendwise_expenses", JSON.stringify(expenses));
  renderExpenses();
}

function renderExpenses() {
  listEl.innerHTML = "";
  let total = 0;

  expenses.forEach((item, index) => {
    total += item.amount;
    const li = document.createElement("li");
    li.innerHTML = `
      <div>
        <strong>${item.title}</strong>
        <span>(${item.category}) - $${item.amount.toFixed(2)}</span>
      </div>
      <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
    `;
    listEl.appendChild(li);
  });

  totalSpentEl.textContent = `$${total.toFixed(2)}`;
  totalCountEl.textContent = expenses.length;
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  saveAndRender();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categoryInput.value;

  if (!title || isNaN(amount) || amount <= 0) return;

  expenses.push({ title, amount, category });
  titleInput.value = "";
  amountInput.value = "";
  saveAndRender();
});

renderExpenses();
