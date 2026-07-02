let cookieCount = 0;

const cookieDisplay = document.querySelector('#cookie-display');
const buzzerBtn = document.querySelector('#buzzer-btn');

buzzerBtn.addEventListener('click', function() {
    cookieCount = cookieCount + 1;
    if (cookieCount === 1) {
        cookieDisplay.textContent = `You won ${cookieCount} cookie`;

    } else {
        cookieDisplay.textContent = `You won ${cookieCount} cookie`;
    }
});











