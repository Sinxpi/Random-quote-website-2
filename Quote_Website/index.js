const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const newQuoteButton = document.getElementById("getQuote");

quoteElement.textContent = '"Made by yours truly 😘."';

authorElement.textContent = "- Sinxpi";

async function get_quote_api(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();

        return data;

    } catch (error) {
        console.error("Error:", error);
    }
}

newQuoteButton.addEventListener("click", async () => {

    const quote_api = await get_quote_api("https://dummyjson.com/quotes/random");

    quoteElement.textContent = `"${quote_api.quote}"`;

    authorElement.textContent = `— ${quote_api.author}`;

});








