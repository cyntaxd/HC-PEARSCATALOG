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
    <h2>PearMaxPro Sentient Toaster</h2>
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
    <h2>PearMax Wett™ Washashing Machinine</h2>
    <div class="price-group">
      <p class="currentPrice">$540</p>
    </div>
    <p class="description">Exclusive quality washashing machinines of exceptional durability and operation! Very conventient to use, and saves up to 5 mL of water a day! Power efficient and fuel efficient and coolant efficient and pear efficient as well! Earns a Pear++ rating on the Pears efficiency chart. 10 minute limited warranty. </p>
    <p class="disclaimer">Returns and or warranty claims not available past warranty expiry date. Warranty can be extended for a rate of $5 per day.</p>
    <h3>Manufactured in the USA by Pears Appliances, Co. Ltd. LLC. INC.</h3>
  `,
  refrig: `
    <img src="content/refrigerator.png">
    <h2>PearMax Chill™ 300 Refrigerator</h2>
    <div class="price-group">
      <p class="currentPrice">$1799</p>
      <p class="oldPrice">$2399</p>
    </div>
    <p class="description">Our new in-house (or rather, in-catalog) brand refrigerator, the PearMax Chill 300! Now with 2 more modes! Oven and Antarctica modes now unlockable with extra payment of $500 each. New upgrade over previous generation (Chill 200): anti-theft countermeasures utilizing RDX explosive, Quick Kill APS, and ARAT I ERA.</p>
    <p class="disclaimer">Modes do not have a separate chamber. All 3 modes (including standard) utilize the main refrigerator chamber.</p>
    <h3>Proudly made in Zimbabwe by the PowerSlow Electrical Corporation</h3>
  `,
  dish: `
    <img src="content/dishwasher.png">
    <h2>PearMax Wash⁻¹ 360 Dishdirtyer</h2>
    <div class="price-group">
      <p class="currentPrice">$1099</p>
      <p class="oldPrice">$1399</p>
    </div>
    <p class="description">The World's FIRST Dishdirtyer! It can dirty up to 300 dishes an hour! Efficiency rating at 300 grams of dirt usage per hour. No other dishdirtyer is this economical*! 23" clearance required to install in undercounter dishwasher space. Other forms/alternatives of dirt are also accepted, such as clay, silt and sewage.</p>
    <p class="disclaimer">*No other dishdirtyer exists so this statement is true. Additionally, do not use dishdirtyer with soap or water or warranty is null and void.</p>
    <h3>Proudly sponsored by Big Dirt</h3>
  `,
  fProcessor: `
    <img src="content/food processor.png">
    <h2>PearMax Chopp&trade; 600 Food Processor</h2>
    <div class="price-group">
      <p class="currentPrice">$999</p>
    </div>
    <p class="description">Ever have trouble with your food processor being unable to chop your vegetables? Well look no further than the PearMax Chopp&trade; 600, the industry leading food processor. Equipped with extremely tough steel alloy blades, this machine is guaranteed to cut up anything you put inside. Powered by a 5.5kW / 7.5 hp electric motor, it can process up to 250kg of vegetables and whatnot in a single hour!</p>
    <p class="disclaimer">PearMax and its parent company Pears Catalog is not responsible for loss of limbs, life or other injuries gained from improperly using this machine.</p>
    <h3>Made with American Manufactured Steel (with steel sourced from domestic and foreign sources)</h3>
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