 /* DECLERATIONS */
 const button = document.querySelector(".button");
 const clicksHeader = document.querySelector(".clicks");
 const multiplierHeader = document.querySelector(".multiplier");
 const cpsParagraph = document.querySelector(".cps-para");

 const pickaxeButton = document.querySelector(".buy-pickaxe");
 const drillButton = document.querySelector(".buy-drill");
 const tntButton = document.querySelector(".buy-tnt");
 const ironPickaxeButton = document.querySelector(".buy-iron-pickaxe");
 const villagerButton = document.querySelector(".buy-villager");

 const rebirthButton = document.querySelector(".rebirth-button");

 let clicksForRebirth = 5000;
 let clicks = 0;
 let cps = 0;
 let multiplier = 1;

 let buttonStyle = 1;
 let clickPower = 1;

 const PICKAXE_VALUE = 100;
 const DRILL_VALUE = 1000;
 const TNT_VALUE = 10000;
 const IRON_PICKAXE_VALUE = 500;
 const VILLAGER_VALUE = 100000;
 const MAX_STYLE_VALUE = 9;

 /* MAIN */
loadGame();
 updateUI();

button.addEventListener("click", increaseClicks);

pickaxeButton.addEventListener("click", () => {
    buy(PICKAXE_VALUE, PICKAXE_VALUE / 100);
});

drillButton.addEventListener("click", () => {
     buy(DRILL_VALUE, DRILL_VALUE / 100);
});

tntButton.addEventListener("click", () => {
     buy(TNT_VALUE, TNT_VALUE / 100);
});

ironPickaxeButton.addEventListener("click", () => {
    buyClickPower(IRON_PICKAXE_VALUE, 4);
});

villagerButton.addEventListener("click", () => {
    buy(VILLAGER_VALUE, VILLAGER_VALUE / 100);
});

rebirthButton.addEventListener("click", rebirth);

// Asynchronously running
 setInterval(() => {
     if (cps > 0) {
         clicks += cps;
         updateUI()
     }
 }, 1000);

 // Save progress every second
setInterval(saveGame, 1000);

/* FUNCTIONS */

 function increaseClicks() {
     clicks += clickPower * multiplier;
     clicksHeader.textContent = clicks;
 }

 function updateUI() {
     clicksHeader.textContent = clicks;
 }

 function rebirth() {
     if (clicks >= clicksForRebirth) {
         cps = 0;
         cpsParagraph.textContent = `Clicks per second: ${cps}`;

         multiplier*= 2;
         clickPower = 1;
         multiplierHeader.textContent = `Multiplier: ${multiplier}x`;

         clicks -= clicksForRebirth;
         clicksForRebirth = Math.round(clicksForRebirth * 1.5);

         rebirthButton.textContent = `Rebirth (${clicksForRebirth} Clicks)`;

         buttonStyle++;

         if (buttonStyle <= MAX_STYLE_VALUE) {
             button.style.background = `url("assets/button_variants/${buttonStyle}.png") no-repeat center / 100% 100%`;
         }

         updateUI();
     }
 }

 function saveGame() {
     Memory.save("game", { clicks, cps, multiplier, clickPower, clicksForRebirth, buttonStyle });
 }

 function loadGame() {
     const saved = Memory.load("game");
     if (!saved) return;

     clicks = saved.clicks ?? 0;
     cps = saved.cps ?? 0;
     multiplier = saved.multiplier ?? 1;
     clickPower = saved.clickPower ?? 1;
     clicksForRebirth = saved.clicksForRebirth ?? 5000;
     buttonStyle = saved.buttonStyle ?? 1;

     cpsParagraph.textContent = `Clicks per second: ${cps}`;
     multiplierHeader.textContent = `Multiplier: ${multiplier}x`;
     rebirthButton.textContent = `Rebirth (${clicksForRebirth} Clicks)`;

     if (buttonStyle > 1 && buttonStyle <= MAX_STYLE_VALUE) {
         button.style.background = `url("assets/button_variants/${buttonStyle}.png") no-repeat center / 100% 100%`;
     }
 }

 function buyClickPower(value, amount) {
     if (clicks >= value) {
         clickPower += amount;
         clicks -= value;
         updateUI();
     }
 }

 function buy(value, amountofCPS) {
     if (clicks >= value) {
         cps += amountofCPS * multiplier;
         clicks -= value;

         cpsParagraph.textContent = `Clicks per second: ${cps}`;
         updateUI();
     }
 }