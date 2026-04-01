

const form = document.getElementById("form");
const type = document.getElementById("type");
const text = document.getElementById("text");
const amount = document.getElementById("amount");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const list = document.getElementById("list");

/* GET DATA SAFELY */
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

/* FIX OLD DATA (IMPORTANT) */
transactions = transactions.map(t => {
if(!t.type){
return {
...t,
type: t.amount < 0 ? "withdraw" : "deposit",
amount: Math.abs(t.amount)
};
}
return t;
});

/* TXN ID */
function generateTXN(){
return "TXN-" + Math.random().toString(16).toUpperCase().slice(2,10);
}

function updateUI(){

let deposits = 0;
let withdrawals = 0;

list.innerHTML = "";

transactions.forEach(t => {

const li = document.createElement("li");

li.innerHTML = `
<div>
<strong>${t.text}</strong><br>
<small style="color:#8aa0b6">${t.id} • ${t.type.toUpperCase()}</small>
</div>

<span style="color:${t.type === 'deposit' ? '#00d38a' : '#ffb020'}">
${t.type === 'deposit' ? '+' : '-'}₦${t.amount}
</span>
`;

list.appendChild(li);

if(t.type === "deposit") deposits += Number(t.amount);
else withdrawals += Number(t.amount);

});

/* FIXED BALANCE LOGIC */
balanceEl.textContent = deposits - withdrawals;
incomeEl.textContent = deposits;
expenseEl.textContent = withdrawals;

/* SAVE */
localStorage.setItem("transactions", JSON.stringify(transactions));
}

form.addEventListener("submit", e => {
e.preventDefault();

let amt = Number(amount.value);

if(amt <= 0){
alert("Enter a valid amount");
return;
}

const newTransaction = {
id: generateTXN(),
text: text.value,
amount: amt,
type: type.value,
date: new Date().toISOString()
};

transactions.push(newTransaction);

text.value = "";
amount.value = "";

updateUI();
});

updateUI();
