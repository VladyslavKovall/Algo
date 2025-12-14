const file1Data = require("./file1");
const file2Data = require("./file2");
const fs = require("fs");

console.log(" АЛГОРИТМ ОБ'ЄДНАННЯ ВІДСОРТОВАНИХ ФАЙЛІВ");
console.log("=".repeat(60));

console.log("\nКрок 1: Імпорт даних з файлів");
console.log("-".repeat(40));
console.log(`Дані з file1.js: [${file1Data.join(", ")}]`);
console.log(`Дані з file2.js: [${file2Data.join(", ")}]`);

console.log("\nКрок 2: Перевірка відсортованості масивів");
console.log("-".repeat(40));

function isSorted(arr, name) {
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < arr[i - 1]) {
      console.log(
        ` ${name} НЕ відсортований! Елемент ${arr[i]} < ${
          arr[i - 1]
        } на позиції ${i}`
      );
      return false;
    }
  }
  console.log(` ${name} правильно відсортований`);
  return true;
}

const file1Sorted = isSorted(file1Data, "Файл 1");
const file2Sorted = isSorted(file2Data, "Файл 2");

if (!file1Sorted || !file2Sorted) {
  console.log("\n ПОМИЛКА: Один з файлів не відсортований!");
  return;
}

console.log("\nКрок 3: Ініціалізація змінних алгоритму");
console.log("-".repeat(40));

let i = 0;
let j = 0;
let result = [];
let stepCounter = 1;

console.log(`i = ${i} (індекс для файлу 1)`);
console.log(`j = ${j} (індекс для файлу 2)`);
console.log(`result = [] (порожній результуючий масив)`);

console.log("\nКрок 4: Основний цикл злиття");
console.log("-".repeat(40));
console.log("Порівнюємо елементи та додаємо менший до результату\n");

while (i < file1Data.length && j < file2Data.length) {
  const current1 = file1Data[i];
  const current2 = file2Data[j];

  console.log(`Підкрок ${stepCounter}:`);
  console.log(
    `  Порівнюємо: file1[${i}] = ${current1} з file2[${j}] = ${current2}`
  );

  if (current1 < current2) {
    result.push(current1);
    console.log(
      `  ${current1} < ${current2} → додаємо ${current1} до результату`
    );
    console.log(`  Збільшуємо індекс i: ${i} → ${i + 1}`);
    i++;
  } else if (current1 > current2) {
    result.push(current2);
    console.log(
      `  ${current1} > ${current2} → додаємо ${current2} до результату`
    );
    console.log(`  Збільшуємо індекс j: ${j} → ${j + 1}`);
    j++;
  } else {
    result.push(current1);
    console.log(`  ${current1} = ${current2} → додаємо ${current1} `);
    console.log(
      `  Збільшуємо обидва індекси: i: ${i} → ${i + 1}, j: ${j} → ${j + 1}`
    );
    i++;
    j++;
  }

  console.log(`  Поточний результат: [${result.join(", ")}]`);
  console.log();
  stepCounter++;
}

console.log("Крок 5: Обробка залишкових елементів");
console.log("-".repeat(40));

if (i < file1Data.length) {
  console.log(`Файл 2 закінчився. Додаємо залишкові елементи з файлу 1:`);
  console.log(`Залишилося елементів у файлі 1: ${file1Data.length - i}`);

  let remainingCount = 0;
  while (i < file1Data.length) {
    const element = file1Data[i];
    result.push(element);
    console.log(`  Додаємо file1[${i}] = ${element}`);
    i++;
    remainingCount++;
  }
  console.log(` Додано ${remainingCount} залишкових елементів з файлу 1`);
}

if (j < file2Data.length) {
  console.log(`Файл 1 закінчився. Додаємо залишкові елементи з файлу 2:`);
  console.log(`Залишилося елементів у файлі 2: ${file2Data.length - j}`);

  let remainingCount = 0;
  while (j < file2Data.length) {
    const element = file2Data[j];
    result.push(element);
    console.log(`  Додаємо file2[${j}] = ${element}`);
    j++;
    remainingCount++;
  }
  console.log(` Додано ${remainingCount} залишкових елементів з файлу 2`);
}

if (i >= file1Data.length && j >= file2Data.length) {
  console.log(" Обидва файли повністю оброблені");
}

console.log("\nКрок 6: Створення результуючого файлу");
console.log("-".repeat(40));

const outputFileName = "merged_result.txt";
const outputContent = result.join("\n");

try {
  fs.writeFileSync(outputFileName, outputContent);
  console.log(`Результат успішно записано у файл "${outputFileName}"`);
} catch (error) {
  console.log(` Помилка запису файлу: ${error.message}`);
}

console.log("\n ПІДСУМОК РЕЗУЛЬТАТІВ");
console.log("=".repeat(60));
console.log(`Початкових елементів у файлі 1: ${file1Data.length}`);
console.log(`Початкових елементів у файлі 2: ${file2Data.length}`);
console.log(
  `Загальна кількість початкових елементів: ${
    file1Data.length + file2Data.length
  }`
);
console.log(
  `Елементів у результаті (після видалення дублікатів): ${result.length}`
);
console.log(
  `Видалено дублікатів: ${file1Data.length + file2Data.length - result.length}`
);
console.log();
console.log("Фінальний об'єднаний масив:");
console.log(`[${result.join(", ")}]`);
console.log();

console.log("\n АЛГОРИТМ ЗАВЕРШЕНО");
console.log("=".repeat(60));

module.exports = result;
