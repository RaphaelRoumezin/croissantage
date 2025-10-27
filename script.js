let croissantCounter = 0;

const button = document.getElementById('croissantBtn');
const countDisplay = document.getElementById('croissantCount');

button.addEventListener('click', function() {
    croissantCounter++;
    updateDisplay();
});

function updateDisplay() {
    const croissants = '🥐'.repeat(croissantCounter);
    countDisplay.textContent = croissants;
}
