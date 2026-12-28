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
let favoriteQuotes = [];
let currentQuoteIndex = null;

const favBtn = document.querySelector('#fav-btn');
const quoteCard = document.querySelector('.quote-card');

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
    if (quotes.length === 0) return;
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selectedQuote = quotes[randomIndex];
    currentQuoteIndex = randomIndex;
    quoteCard.classList.toggle('is-favorite', favoriteQuotes.includes(currentQuoteIndex));
    favBtn.textContent = favoriteQuotes.includes(currentQuoteIndex)
        ? '★ Favoritmarkerad'
        : '☆ Markera som favorit';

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
// Favoritmarkering på kort
favBtn.addEventListener('click', () => {
    if (currentQuoteIndex === null) return;
    quoteCard.classList.toggle('is-favorite');

    if (quoteCard.classList.contains('is-favorite')) {
        favoriteQuotes.push(currentQuoteIndex);
        favBtn.textContent = '★ Favoritmarkerad';
    } else {
        favoriteQuotes = favoriteQuotes.filter(index => index !== currentQuoteIndex);
        favBtn.textContent = '☆ Markera som favorit';
    }
});