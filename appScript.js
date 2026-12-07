/* 
        <div class="itemPopup">
            <img src=""> // image src
            <h2></h2>  // product title/name
            <p class="newPrice">$</p> // original price(if applicable)
            <p class="oldPrice">$</p> // current price
            <p class="description"></p> // descriptiont
            <p class="disclaimer"></p> // disclaimer (if applicable)
            <h3></h3>
        </div>

*/

const popupData = {
    toaster: `
        <div class="itemPopup">
            <img src="content/sentient toaster.png">
            <h2> Sentient Toaster</h2>
            <p class="newPrice">$120</p>
            <p class="oldPrice">$240</p>
            <p>Our premier product, a high quality, high intelligence sentient toaster. Is capable of sustaining conversation with all topics, and retains memory of previous conversations! Is capable of conversing with multiple individuals at the same time, so your breakfasts, lunches or dinners will be so much more interactive and so less lonelier!</p>
            <p class="disclaimer">Toaster memory is subject to random remote searches for user safety</p>
            <h3>Proudly sponsored by Block Safety</h3>
        </div>
    `
}

const buttons = document.getElementById('.product');
const popup = document.getElementById('popup');
const popupContent = document.getElementById('popup-content');
const closeButton = document.getElementById('close-popup');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const id = button.getAttribute('data-id');
        popupContent.innerHTML = popupData[id];
        popup.classList.remove('hidden');

        setTimeout(() => {
            popup.classList.add('show-content');
        }, 10);
    });
});

closeButton.addEventListener('click', () => {
    popup.classList.remove('show-content');
    popup.classList.add('hidden');
})

document.addEventListener('click', (event) => {
    const isClickInsidePopup = popup.contains(event.target);
    const isPopupButton = event.target.closest('.popupButton');

    if (!isClickInsidePopup && !isPopupButton && !popup.classList.contains('hidden')) {
        popup.classList.remove('show-content');
        popup.classList.add('hidden');
    }
});