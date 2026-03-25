inventory = {
    sword: 2,
    zelia: 0,
    xz: 100,
};
for ( i in inventory){
    if (inventory[i] > 0){
        console.log('у вас есть ' + inventory[i] + 'шт предмета ' + i)
    }
}
/////////////////////////////////////////////////////////////////////////////////////////////////
shopItems = [
  { name: "Меч", price: 100 },
  { name: "Зелье", price: 50 },
  { name: "Щит", price: 75 },
];

for (j of shopItems) {
  if (j.price < 60) {
    console.log(j.name);
  }
}
///////////////////////////////////////////////////////////////////////////////////////////////////
let total = 0;

for ( k = 0; k < shopItems.length; k++) {
  if (k % 2 === 0) {
    total += shopItems[k].price;
  }
}

console.log("Сумма:", total);
/////////////////////////////////////////////
let roll;

while (roll !=6) {
  roll = Math.floor(Math.random() * 6) + 1;
  console.log("Выпало:", roll);
}

console.log("Критический успех! Скидка активирована");
/////////////////////////////////////////////////////////////
let playerGold = 120;

const shopItems2 = [
  { name: "Меч", price: 50 },
  { name: "Щит", price: 40 },
  { name: "Зелье", price: 30 }
];

while (playerGold > 0 && shopItems2.length > 0) {
  let item = shopItems2[0];

  if (playerGold >= item.price) {
    playerGold -= item.price;
    console.log(`Куплен: ${item.name}`);
    shopItems2.shift();
  } else {
    break;
  }
}

console.log("Остаток золота:", playerGold);