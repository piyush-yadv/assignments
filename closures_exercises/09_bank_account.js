const makeAccount = function (initBalance) {
  let balance = initBalance;

  return {
    deposit: function (amount) {
      balance += amount;
      console.log("Deposit Successful");
      return balance;
    },

    withdraw: function (amount) {
      if (balance > amount) {
        balance -= amount;
        console.log("withdrawl successful");
        return balance;
      }
      console.log("Withdrawl failed, Insufficient Balance");
      return balance;
    },

    getBalance: function () {
      console.log("Check balance");

      return balance;
    },
  };
};

const firstAccount = makeAccount(1000);

console.log(firstAccount.deposit(100));
console.log(firstAccount.withdraw(300));
console.log(firstAccount.getBalance());
