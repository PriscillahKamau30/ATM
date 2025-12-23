/*
  accounts
*/

const accounts = [
  { name: "Priscillah Kamau", pin: "1234", account_number: 98765, amount: 0 },
  { name: "Samson Mwangi", pin: "5678", account_number: 54321, amount: 0 },
];

let atm = null;

/*
  function for creating an account
*/
function createAccount() {
  const name = prompt("Enter your name");
  const pin = prompt("Enter your 4 digit pin");

  if (!name) {
    alert("Name is required");
    return;
  }

  if (isNaN(pin) || pin.length !== 4) {
    alert("Pin must be 4 numbers");
    return;
  }

  // simple account number generation
  const account_number = new Date().getTime();

  // check if account exists
  for (let i = 0; i < accounts.length; i++) {
    let singleAccount = accounts[i];
    if (singleAccount.account_number === account_number) {
      alert("Account number already exists");
      return;
    }
  }

  const account = {
    name: name,
    pin: pin,
    account_number: account_number,
    amount: 0,
  };

  accounts.push(account);
  alert(`Account created successfully.
Your account number is ${account_number}`);
}

/*
  Login user
*/
function loginUser() {
  const account_number = prompt("Enter your account number");
  const pin = prompt("Enter your pin");

  let foundAccount = null;

  for (let i = 0; i < accounts.length; i++) {
    let singleAccount = accounts[i];
    if (singleAccount.account_number == account_number) {
      foundAccount = singleAccount;
      break;
    }
  }

  if (!foundAccount) {
    alert("Account not found");
    return;
  }

  if (pin !== foundAccount.pin) {
    alert("Wrong pin");
    return;
  }

  atm = foundAccount;
  alert(`Welcome ${atm.name}`);
}

/*
  Deposit
*/
function deposit() {
  if (!atm) {
    alert("Login first");
    return;
  }

  let amountToDeposit = prompt("Enter amount to deposit");

  if (isNaN(amountToDeposit)) {
    alert("Enter a number");
    return;
  }

  let numberAmount = Number(amountToDeposit);

  if (numberAmount <= 0) {
    alert("Amount must be greater than zero");
    return;
  }

  storeLastTransction(numberAmount, "deposit", atm.amount);
  atm.amount = atm.amount + numberAmount;

  alert("Deposit successful");
}

/*
  Withdraw
*/
function withdraw() {
  if (!atm) {
    alert("Login first");
    return;
  }

  let amountToWithdraw = prompt("Enter amount to withdraw");

  if (isNaN(amountToWithdraw)) {
    alert("Enter a valid number");
    return;
  }

  amountToWithdraw = Number(amountToWithdraw);

  if (amountToWithdraw <= 0) {
    alert("Withdrawal amount must be greater than zero");
    return;
  }

  if (atm.amount < amountToWithdraw) {
    alert("Insufficient balance");
    return;
  }

  storeLastTransction(amountToWithdraw, "withdraw", atm.amount);
  atm.amount = atm.amount - amountToWithdraw;

  alert("Withdrawal successful");
}

/*
  Store last transaction
*/
function storeLastTransction(amount, type, prevBalance) {
  let date = new Date();

  let transaction = {
    amount: amount,
    type: type,
    prevBalance: prevBalance,
    date: date.toLocaleString(),
  };

  atm.lastTransaction = transaction;
}

/*
  Show balance
*/
function showBalance() {
  if (!atm) {
    alert("Please login");
    return;
  }

  if (atm.lastTransaction) {
    alert(`Hi ${atm.name}
Balance: ${atm.amount}

Last Transaction
Type: ${atm.lastTransaction.type}
Date: ${atm.lastTransaction.date}
Previous Balance: ${atm.lastTransaction.prevBalance}
Amount Transacted: ${atm.lastTransaction.amount}`);
  } else {
    alert(`Hi ${atm.name}
Balance: ${atm.amount}`);
  }
}

/*
  Logout
*/
function logout() {
  atm = null;
  alert("Logged out");
}
