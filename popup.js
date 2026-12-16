/* TEMPLATE FOR [PAGE]DATA FILES

    <img src="">
    <h2></h2>
    <div class="price-group">
      <p class="currentPrice">$</p>
      <p class="oldPrice">$</p>
    </div>
    <p class="description"></p>
    <p class="disclaimer"></p>
    <h3></h3>

*/

const popupData = window.popupData || {};

const buttons = document.querySelectorAll('.popup-button');
const popup = document.getElementById('popup');
const popupContent = document.getElementById('popup-content');
const closeBtns = document.querySelectorAll('.close-popup');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const id = button.getAttribute('data-id');
    if (!id || !popupData[id]) return;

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