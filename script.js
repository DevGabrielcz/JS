const convertButton = document.querySelector(".convert-button");

function convertValues() {
    const inputCurrentsValue = document.querySelector("#valor").value;


    const currencyValueToConvert = document.querySelector("#moeda-origem").value;
    const currencyValueConverted = document.querySelector("#moeda-destino").value;
    console.log("Valor digitado:", inputCurrentsValue);
    console.log("Moeda origem:", currencyValueToConvert);
    console.log("Moeda destino:", currencyValueConverted);


    const value = parseFloat(inputCurrentsValue);


    if (isNaN(value) || value <= 0) {
        alert("Digite um valor válido!");
        return;
    }

    const dollarToday = 5.2;
    const euroToday = 5.5;
    let convertedValue;
    let rate;


    if (currencyValueToConvert === "BRL" && currencyValueConverted === "USD") {
        // Real para Dólar
        convertedValue = value / dollarToday;
        rate = 1 / dollarToday;
    }
    else if (currencyValueToConvert === "USD" && currencyValueConverted === "BRL") {
        // Dólar para Real
        convertedValue = value * dollarToday;
        rate = dollarToday;
    }
    else if (currencyValueToConvert === "BRL" && currencyValueConverted === "EUR") {
        // Real para Euro
        convertedValue = value / euroToday;
        rate = 1 / euroToday;
    }
    else if (currencyValueToConvert === "EUR" && currencyValueConverted === "BRL") {
        // Euro para Real
        convertedValue = value * euroToday;
        rate = euroToday;
    }
    else if (currencyValueToConvert === "USD" && currencyValueConverted === "EUR") {

        const usdToBrl = value * dollarToday;
        convertedValue = usdToBrl / euroToday;
        rate = dollarToday / euroToday;
    }
    else if (currencyValueToConvert === "EUR" && currencyValueConverted === "USD") {

        const eurToBrl = value * euroToday;
        convertedValue = eurToBrl / dollarToday;
        rate = euroToday / dollarToday;
    }
    else {

        convertedValue = value;
        rate = 1;
    }

    function formatCurrency(amount, currency) {
        if (currency === "BRL") {
            return "R$ " + amount.toFixed(2).replace(".", ",");
        } else if (currency === "USD") {
            return "US$ " + amount.toFixed(2);
        } else if (currency === "EUR") {
            return "€ " + amount.toFixed(2).replace(".", ",");
        }
        return amount.toFixed(2);
    }

    const formattedOriginal = formatCurrency(value, currencyValueToConvert);
    const formattedConverted = formatCurrency(convertedValue, currencyValueConverted);

    const resultadoTexto = document.querySelector("#resultado-texto");
    const taxaCambioTexto = document.querySelector("#taxa-cambio");

    resultadoTexto.innerHTML = `${formattedOriginal} = ${formattedConverted}`;
    taxaCambioTexto.textContent = `Taxa: 1 ${currencyValueToConvert} = ${rate.toFixed(4)} ${currencyValueConverted}`;

    console.log("Valor convertido:", convertedValue);
    console.log("Resultado:", formattedOriginal, "=", formattedConverted);
}

convertButton.addEventListener("click", convertValues);