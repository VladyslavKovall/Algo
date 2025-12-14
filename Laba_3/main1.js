const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const queue = [];   
let inputStep = 0;

console.log("=== Побудова черги ===");
function promptInput() {
  rl.question('Введіть число ', (answer) => {
    const trimmed = answer.trim();
    if (trimmed.toLowerCase() === 'ok') {
      console.log('=== Закінчення вводу ===');
      console.log(`Початкова черга: [${queue.join(', ')}]`);
      processQueue(queue);
      rl.close();
      return;
    }

    const num = Number(trimmed);
    if (Number.isNaN(num)) {
      console.log(`[!] "${trimmed}" не розпізнано як число. Введіть, будь ласка, число`);
      promptInput();
      return;
    }

    inputStep += 1;
    console.log(`Крок ${inputStep}: Введено ${num} → додаю в чергу (enqueue)`);
    queue.push(num);
    console.log(`Поточна черга: [${queue.join(', ')}]\n`);
    promptInput();
  });
}

function processQueue(q) {
  console.log('=== Обробка черги: видаляємо числа, кратні 5 ===');
  const newQueue = [];
  let procStep = 0;

  // Обробляємо чергу в порядку FIFO
  while (q.length > 0) {
    procStep += 1;
    const el = q.shift(); 
    console.log(`Крок обробки ${procStep}: Виймання з черги → ${el}`);

    if (el % 5 === 0) {
      console.log(`   ${el} кратне 5.`);
    } else {
      console.log(`    ${el} НЕ кратне 5.`);
      newQueue.push(el);
    }

    console.log(`   Стан нової черги зараз: [${newQueue.join(', ')}]\n`);
  }

  console.log('=== Готово ===');
  console.log('Черга після видалення чисел, кратних 5:');
  console.log(`[${newQueue.join(', ')}]`);
}

promptInput();


