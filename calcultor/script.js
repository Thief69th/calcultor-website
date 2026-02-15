// Search Functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const calculatorCards = document.querySelectorAll('.calculator-card');

    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();

            calculatorCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();

                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
});

// Utility Functions
function formatNumber(num) {
    return new Intl.NumberFormat('en-IN', {
        maximumFractionDigits: 2,
        minimumFractionDigits: 2
    }).format(num);
}

function formatCurrency(num) {
    return '₹ ' + formatNumber(num);
}

function showResult(elementId) {
    const resultBox = document.getElementById(elementId);
    if (resultBox) {
        resultBox.classList.add('show');
    }
}

function hideResult(elementId) {
    const resultBox = document.getElementById(elementId);
    if (resultBox) {
        resultBox.classList.remove('show');
    }
}
