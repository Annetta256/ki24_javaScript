const form = document.getElementById("request-form");
const urlInput = document.getElementById("url-input");
const button = document.getElementById("submit-button");
const waitingMessage = document.getElementById("waiting-message");
const resultSection = document.getElementById("result-section");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const url = urlInput.value.trim();

    if (!url) {
        return;
    }

    button.disabled = true;

    waitingMessage.textContent = "Надсилання запиту";

    resultSection.textContent = "";

    let timeoutId; 

    try {
    timeoutId = setTimeout(() => {
        waitingMessage.textContent = "Це займає довше, ніж зазвичай"}, 2000);

        const response = await fetch(url);

        const responseText = await response.text();

        if (response.ok) {
            resultSection.textContent = `HTTP-статус: ${response.status} ${response.statusText}\n\n${responseText}`;
        } else {
            resultSection.textContent = `HTTP-помилка: ${response.status} ${response.statusText}\n\n${responseText}`;
        }
}

catch (error) {
    resultSection.textContent = `Мережева помилка: ${error.message}`
}

finally {
    clearTimeout(timeoutId);
    waitingMessage.textContent = "";
    button.disabled = false;
}
});