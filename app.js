let balance = 0;

function addMoney() {
  let amount = document.getElementById("amount").value;
  balance += Number(amount);
  document.getElementById("balance").innerText = balance;
}

