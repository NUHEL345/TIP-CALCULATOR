
const calculateBtn = document.getElementById('calculateBtn');
calculateBtn.addEventListener('click' , calculateTip);
function calculateTip() {
    const billAmount = document.getElementById('billAmount').value;
    const tipPercentage = document.getElementById('tipPercentage').value;

    const bill = Number(billAmount);
    const tipPercent =  Number(tipPercentage);

    if (bill <= 0 || tipPercent < 0) {
        alert('Please enter valid numbers!');
        return;
    }

    const tipAmount = bill * (tipPercent / 100);
    const totalBill = bill + tipAmount;

    document.getElementById('tipAmount').textContent = '$' + tipAmount. toFixed(2);
    document.getElementById('totalBill').textContent = '$' +totalBill.toFixed(2);
};