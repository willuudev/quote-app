const themeBtn = document.querySelector('#theme-btn');

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = 'Flashmode';
    } else {
        themeBtn.textContent = 'Darkmode';
    }
});

let quotes = [];

function loadQuotes() {
    fetch('quotes.json')
        .then(response => response.json())
        .then(data => {
            quotes = data;
            console.log('Citat laddade:', quotes);
        })
        .catch(error => {
            console.log('Fel vid hämtning:', error);
        });
}
function displayRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selectedQuote = quotes[randomIndex];

    document.querySelector('#quote-text').textContent = selectedQuote.quote;
    document.querySelector('#quote-author').textContent = selectedQuote.author;
    document.querySelector('#quote-category').textContent = selectedQuote.category;
}
document.addEventListener('DOMContentLoaded', () => {
    console.log('Sidan har laddats');
    loadQuotes();

    const newQuoteBtn = document.querySelector('#new-quote-btn');
    newQuoteBtn.addEventListener('click', displayRandomQuote);
});