function initCashout() {
  document.getElementById("cashout-btn").addEventListener("click", function () {
    // 1 - get the agent number
    // 2 - get the amount validate convert to number
    // 3 - get the current balance validate convert to number
    // 4 - calculate new balance (current balance - amount)
    // 5 - get the pin varify validate convert to number
    // 5.1 - if the pin is correct, withdraw the money
    // 5.2 - if the pin is incorrect, show the error message and return

    const agentNumber = document.getElementById("cashout-number").value;
    const amount = document.getElementById("cashout-amount").value;
    const balance = document.getElementById("balance").innerText;
    const newBalance = Number(balance) - Number(amount);
    const pin = document.getElementById("cashout-pin").value;

    if (agentNumber === "" || amount === "" || pin === "") {
      document.getElementById("error-message-text").innerText =
        "Please enter a valid agent number, amount and pin";
      return;
    }
    if (amount <= 0) {
      document.getElementById("error-message-text").innerText =
        "Amount must be greater than 0";
      return;
    }
    if (pin.length !== 4) {
      document.getElementById("error-message-text").innerText =
        "Pin must be 4 digits";
      return;
    }
    if (agentNumber.length !== 11) {
      document.getElementById("error-message-text").innerText =
        "Agent number must be 11 digits";
      return;
    }
    if (amount > newBalance) {
      document.getElementById("error-message-text").innerText =
        "Amount must be less than the current balance";
      return;
    }
    if (pin !== "1234") {
      document.getElementById("error-message-text").innerText = "Invalid pin";
      return;
    }
    document.getElementById("error-message-text").innerText =
      "Withdraw successful";
    document.getElementById("balance").innerText = newBalance;
  });
}
initCashout();
