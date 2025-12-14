const readline = require("readline");

function charFrequency(line, symbol) {
  console.log(`\n=== Підрахунок частоти символу ===`);
  console.log(`Рядок: "${line}"`);
  console.log(`Символ для пошуку: "${symbol}"`);

  let count = 0;
  console.log("\nПеребір символів у рядку:");
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    console.log(`Індекс ${i}: '${char}'`);
    if (char === symbol) {
      count++;
      console.log(` → Збіг! count = ${count}`);
    }
  }

  const frequency = count / line.length;
  console.log(`\nЗагальна кількість входжень: ${count}`);
  console.log(`Довжина рядка (включаючи пробіли): ${line.length}`);
  console.log(
    `Частота появи символу '${symbol}' в рядку "${line}" дорівнює ${frequency.toFixed(2)}`
  );
  console.log("=== Кінець підрахунку ===\n");
}


const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Введіть рядок > ", (line) => {
  rl.question("Введіть символ > ", (symbol) => {
    charFrequency(line, symbol);
    rl.close();
  });
});
