const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let stack = [];

console.log("Введіть числа для заповнення стека");

function promptInput() {
  rl.question("Введіть число: ", (answer) => {
    if (answer.trim().toLowerCase() === 'ok') {
      console.log("Початковий стек:", stack);

      cyclicShiftMaxOnTop(stack);

     
      rl.close();
      return;
    }

    const num = Number(answer);
    if (!isNaN(num)) {
      stack.push(num); 
      console.log(`Додано ${num} → стек зараз: [${stack.join(", ")}]`);
    } else {
      console.log("Це не число, спробуйте ще раз.");
    }

    promptInput();
  });
}


function cyclicShiftMaxOnTop(stack) {
  if (stack.length === 0) return;

  let max = Math.max(...stack);
  let index = stack.indexOf(max);

  console.log(`\nНайбільший елемент: ${max} (індекс ${index})`);

  let shifted = [];
  let k = 0;

  for (let i = index; i < stack.length; i++) {
    shifted[k] = stack[i];
    console.log(`Додаємо ${stack[i]} → [${shifted.join(", ")}]`);
    k++;
  }
  for (let i = 0; i < index; i++) {
    shifted[k] = stack[i];
    console.log(`Додаємо ${stack[i]} → [${shifted.join(", ")}]`);
    k++;
  }
  console.log(`\nФінальний стек: [${shifted.join(", ")}]`);
}
promptInput();
