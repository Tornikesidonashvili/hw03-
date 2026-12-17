const snowballs = 12; //1
const perSnowman = 3;
console.log(` 1. თოვლის ბაბუები:${snowballs / perSnowman}`);

let carrots = 2; //2
carrots += 3;
console.log(` 2. სტაფილოები: ${carrots}`);

let hats = 0; //3
hats++;
hats++;
console.log(` 3. ქუდები:${hats}`);

const kids = 9; //4
const single = kids % 2;
console.log(` 4. წყვილის გარეშე რჩება: ${single}`);

const temperature = -2; //5
console.log(` 5. ყინავს: ${temperature <= 0}`);

const hasScarf = true; //6
const hasGloves = false;
console.log(` 6. გარეთ გასასვლელად მზად ხარ: ${hasScarf && hasGloves}`);

const scoreText = Number("10") + 5; //7
console.log(` 7. ქულა:${scoreText}`);

const typedNumber = "5"; //8
console.log(` 8. "5" უდრის რიცხვ 5-ს: ${typedNumber === 5} `);
