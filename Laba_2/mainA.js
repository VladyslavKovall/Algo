const readline = require("readline");

function generateArray(n) {
  const arr = [];
  for (let i = 0; i < n; i++) {
    arr.push(Math.floor(Math.random() * n));
  }
  return arr;
}

function sequentialSearch(arr, key) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === key) return i;
  }
  return -1;
}

function binarySearch(arr, key) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === key) return mid;
    if (arr[mid] < key) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

function testSearch(n, m) {
  console.log(`\n=== Тест пошуку (n=${n}, m=${m}) ===`);

  const arr = generateArray(n);
  const sortedArr = [...arr].sort((a, b) => a - b);

  console.log("Масив:", arr);
  console.log("Відсортований масив:", sortedArr);

  const keys = [];
  for (let i = 0; i < m; i++) {
    keys.push(Math.floor(Math.random() * (n * m - i)));
  }
  console.log("Ключі для пошуку:", keys);

  console.time("Послідовний пошук");
  for (let key of keys) {
    const result = sequentialSearch(arr, key);
    console.log(`Ключ ${key} → результат (послідовний): ${result}`);
  }
  console.timeEnd("Послідовний пошук");

  console.time("Бінарний пошук");
  for (let key of keys) {
    const result = binarySearch(sortedArr, key);
    console.log(`Ключ ${key} → результат (бінарний): ${result}`);
  }
  console.timeEnd("Бінарний пошук");
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Введіть кількість елементів у масиві (n): ", (n) => {
  rl.question("Введіть кількість ключів для пошуку (m): ", (m) => {
    testSearch(parseInt(n), parseInt(m));
    rl.close();
  });
});
