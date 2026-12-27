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
document.addEventListener('DOMContentLoaded', () => {
    console.log('Sidan har laddats');
    loadQuotes();
});