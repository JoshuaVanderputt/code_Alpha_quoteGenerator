const localFallbackQuotes = [
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
    { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" }
];

let lastIndex = -1;

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const buttonElement = document.getElementById("new-quote-btn");

function getFallbackQuote() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * localFallbackQuotes.length);
    } while (randomIndex === lastIndex);
    
    lastIndex = randomIndex;
    return localFallbackQuotes[randomIndex];
}

async function fetchRandomQuote() {
    buttonElement.disabled = true;
    
    quoteElement.style.opacity = 0;
    authorElement.style.opacity = 0;

    try {
        const proxyUrl = "https://corsproxy.io/?";
        const apiUrl = "https://zenquotes.io/api/random?nocache=" + Date.now();
        
        const response = await fetch(proxyUrl + encodeURIComponent(apiUrl));
        
        if (!response.ok) throw new Error("API Network response issue");
        
        const data = await response.json();
        
        if (data && data[0]) {
            setTimeout(() => {
                quoteElement.textContent = data[0].q;
                authorElement.textContent = `— ${data[0].a}`;
                fadeInElements();
            }, 150);
            return;
        }
    } catch (error) {
        console.warn("API Error. Activating local backup quote instead.", error);
    }

    setTimeout(() => {
        const backupQuote = getFallbackQuote();
        quoteElement.textContent = backupQuote.text;
        authorElement.textContent = `— ${backupQuote.author}`;
        fadeInElements();
    }, 150);
}

function fadeInElements() {
    quoteElement.style.opacity = 1;
    authorElement.style.opacity = 1;
    buttonElement.disabled = false;
}

quoteElement.style.transition = "opacity 0.15s ease";
authorElement.style.transition = "opacity 0.15s ease";

buttonElement.addEventListener("click", fetchRandomQuote);
window.addEventListener("DOMContentLoaded", fetchRandomQuote);