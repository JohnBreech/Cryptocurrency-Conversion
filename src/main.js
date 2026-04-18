const fromInputElement = document.getElementById("from_currency");
const toInputElement = document.getElementById("to_currency");
const result = document.getElementById("result");

async function exchange(API, fromVal, toVal) {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json()
        if (!data[fromVal] || !data[fromVal][toVal]) {
            result.textContent = "Error: Currency not found. Please check your spelling.";
            return;
        }        
        const currentPrice = data[fromVal][toVal]
        result.textContent = `Current Price: 1 ${fromVal.toUpperCase()} = ${currentPrice.toLocaleString()} ${toVal.toUpperCase()}`;    }
    catch (error) {
        console.error("Fetch error: ", error)
    }
}

function render() {
    const fromVal = fromInputElement.value.trim().toLowerCase();
    const toVal = toInputElement.value.trim().toLowerCase();

    // 3. Now check if the strings are empty
    if (fromVal === "" || toVal === "") {
        result.textContent = "Inputs are empty. Please enter a currency.";
        return; // Stop the function from continuing
    }

    // 4. Clear the error message if the inputs are good
    result.textContent = "Fetching data...";

    // 5. Build the URL and fire the API!
    const API_URL = `https://api.coingecko.com/api/v3/simple/price?ids=${fromVal}&vs_currencies=${toVal}`;
    exchange(API_URL, fromVal, toVal);
}

document.getElementById("exchangeBtn").addEventListener('click', render);
document.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    render()
  }
});