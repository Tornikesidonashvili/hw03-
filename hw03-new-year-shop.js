const ornamentPrice = 7;
const ornamentCount = 6;
console.log(`1.სათამაშოები:${ornamentPrice * ornamentCount} ₾`);

let total = ornamentPrice * ornamentCount;
total += 15;
console.log(`2.გირლიანდით: ${total} ₾`);
total += 5;
console.log(`3.მიწოდებით:  ${total} ₾ `);
console.log(`4.მეგობარზე:  ${total / 4} ₾`);
const cookies = 47;
const perBox = 6;
console.log(
  `5. სავსე ყუთი:   ${parseInt(cookies / perBox)} დარჩა: ${cookies % perBox} `,
);

let visitors = 0;
visitors++;
visitors++;
visitors++;
console.log(`6.სტუმრები: ${visitors}`);

const tableNumber = 17;
console.log(`7.მაგიდა კენტია: ${tableNumber % 2 === 1}`);

const budget = 60;
console.log(`8.ბიუჯეტში ვართ: ${total <= budget}`);

const promoCode = "NY2027";
const typedCode = "ny2027";
console.log(`9. კოდი სწორია: ${promoCode === typedCode}`);

const giftCount = 3;
const giftCountFromForm = "3";
console.log(
  `10. == :${giftCount == giftCountFromForm} === : ${giftCount === giftCountFromForm}`,
);

console.log(`11. ტექსტად:${"10" > "9"}  რიცხვად: ${10 > 9}`);

const isMember = true;
console.log(`12. უფასო მიწოდება:${total && isMember}`);

const isWeekend = false;
const isHoliday = true;
console.log(`საჩუქრის შეფუთვა:${isHoliday || isWeekend}`);
const kidAge = 12;
console.log(`საბავშვო კონკურსი (10–18): ${kidAge >= 10 && 18 >= kidAge}
}`);

const qtyFromForm = "3";
console.log(`16. ფორმის შეკვეთა: ${Number(qtyFromForm * ornamentPrice)}  ₾`);

const sizeText = "25cm";
console.log(`Number: ${Number(sizeText)} parseInt: ${parseInt(sizeText)}`);

const inputText = "ხუთი";
console.log(`18. ეს რიცხვია: ${typeof inputText === Number}`);

const orderId = String(2027) + "-NY";
console.log(`19. შეკვეთა: ${orderId} ტიპი:${typeof orderId}`);

// 20. ჩემი პროგნოზი: true
console.log(`${5 + 10 * 2 > 20 && "4" * 2 === 8}`);
