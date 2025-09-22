async function convertCurrency(amount, from, to) {
    const url = `https://api.currencyapi.com/v3/latest?apikey=cur_live_7GZvHWk7ryElGtJFRMNgmpc1Q5LruAAYrrA7CRx0&base_currency=${from}`;
    const res = await fetch(url);
    const data = await res.json();
    console.log(data);

    if (!data.data[to]) {
        throw new Error("Валюта не найдена: " + to);
    }

    const rate = data.data[to].value;
    return (amount * rate).toFixed(2);
}

document.getElementById("getRateBtn").addEventListener("click", async () => {
    const amount = document.getElementById("amount").value;
    const from = document.getElementById("fromCurrency").value;
    const to = document.getElementById("toCurrency").value;
    const resultEl = document.getElementById("result");

    if (!amount || isNaN(amount)) {
        resultEl.innerText = "Введите правильную сумму!";
        return;
    }

    try {
        const result = await convertCurrency(amount, from, to);
        resultEl.innerText = `${amount} ${from} = ${result} ${to}`;
    } catch (err) {
        resultEl.innerText = "Ошибка: " + err.message;
    }
});