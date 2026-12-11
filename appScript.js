/* 
          <img src=""> // image src
          <h2></h2>  // product title/name
          <div class="price-group">
            <p class="currentPrice">$</p> // current price
            <p class="oldPrice">$</p> // old price(if applicable)
          </div>
          <p class="description"></p> // description
          <p class="disclaimer"></p> // disclaimer (if applicable)
          <h3></h3>

*/

const popupData = {
    toaster: `
          <img src="content/sentient toaster.png">
          <h2>Sentient Toaster</h2>
          <div class="price-group">
            <p class="currentPrice">$120</p>
            <p class="oldPrice">$240</p>
          </div>
          <p>Our premier product, a high quality, high intelligence sentient toaster. Is capable of sustaining conversation with all topics, and retains memory of previous conversations! Is capable of conversing with multiple individuals at the same time, so your breakfasts, lunches or dinners will be so much more interactive and so less lonelier!</p>
          <p class="disclaimer">Toaster memory is subject to random remote searches for user safety</p>
          <h3>Proudly sponsored by Block Safety</h3>
    `,
    washing: `
          <img src="content/washing machine.png">
          <h2>Washashing Machinines</h2>
          <div class="price-group">
            <p class="currentPrice">$540</p>
          </div>
          <p class="description">Exclusive quality washashing machinines of exceptional durability and operation! Very conventient to use, and saves up to 5 mL of water a day! Power efficient and fuel efficient and coolant efficient and pear efficient as well! Earns a Pear++ rating on the Pears efficiency chart. 10 minute limited warranty. </p>
          <p class="disclaimer">Returns and or warranty claims not available past warranty expiry date. Warranty can be extended for a rate of $5 per day.</p>
          <h3>Manufactured in the USA by Pears Appliances, Co. Ltd. LLC. INC.</h3>
    `
}

const buttons = document.querySelectorAll('.popup-button');
const popup = document.getElementById('popup');
const popupContent = document.getElementById('popup-content');
const closeBtns = document.querySelectorAll('.close-popup');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const id = button.getAttribute('data-id');
    popupContent.innerHTML = popupData[id];
    popup.classList.remove('hidden');

    setTimeout(() => {
      popup.classList.add('show-content');
    }, 6);
  });
});

closeBtns.forEach(closeBtn => {
  closeBtn.addEventListener('click', () => {
    popup.classList.remove('show-content');
    popup.classList.add('hidden');
  });
});

document.addEventListener('click', (event) => {
  const isClickInsidePopup = popup.contains(event.target);
  const isPopupButton = event.target.closest('.popup-button');

  if (!isClickInsidePopup && !isPopupButton && !popup.classList.contains('hidden')) {
    popup.classList.remove('show-content');
    popup.classList.add('hidden');
  }
});