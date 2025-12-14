const readline = require("readline");

// Вузол дерева
class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

// Додавання елемента
function insert(root, value) {
  if (!root) return new Node(value);
  if (value < root.value) {
    root.left = insert(root.left, value);
  } else {
    root.right = insert(root.right, value);
  }
  return root;
}

// Видалення елемента
function deleteNode(root, value) {
  if (!root) return null;

  if (value < root.value) {
    root.left = deleteNode(root.left, value);
  } else if (value > root.value) {
    root.right = deleteNode(root.right, value);
  } else {
    // Вузол знайдено
    if (!root.left && !root.right) {
      return null; // листок
    } else if (!root.left) {
      return root.right; // лише правий син
    } else if (!root.right) {
      return root.left; // лише лівий син
    } else {
      // два нащадки → беремо мінімум справа
      let minRight = root.right;
      while (minRight.left) {
        minRight = minRight.left;
      }
      root.value = minRight.value;
      root.right = deleteNode(root.right, minRight.value);
    }
  }
  return root;
}

// Малювання дерева
function printTree(node, prefix = "", isLeft = true) {
  if (!node) return;
  console.log(prefix + (isLeft ? "├── " : "└── ") + node.value);
  const newPrefix = prefix + (isLeft ? "│   " : "    ");
  if (node.left || node.right) {
    if (node.left) printTree(node.left, newPrefix, true);
    if (node.right) printTree(node.right, newPrefix, false);
  }
}

// Прямий обхід
function preorder(root) {
  if (!root) return;
  process.stdout.write(root.value + " ");
  preorder(root.left);
  preorder(root.right);
}

// Знаходження максимального значення 
function findMax(root) {
  if (!root) return null;
  let current = root;
  while (current.right) {
    current = current.right;
  }
  return current.value;
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let n = 0;
let values = [];
let root = null;

// --- Введення початкового дерева ---
rl.question("Введи кількість елементів у дереві: ", (count) => {
  n = parseInt(count);

  console.log(`Введи ${n} чисел через Enter:`);

  rl.on("line", (line) => {
    if (values.length < n) {
      values.push(parseInt(line.trim()));
      if (values.length === n) {
        for (let v of values) root = insert(root, v);
        console.log("\nПочаткове дерево:");
        printTree(root);
        console.log("\nВведи команду (add/del/print/pre/max/exit):");
      }
    } else {
      handleCommand(line.trim());
    }
  });
});

// --- Обробка команд ---
function handleCommand(cmd) {
  let parts = cmd.split(" ");
  let action = parts[0];
  let arg = parseInt(parts[1]);

  switch (action) {
    case "add":
      root = insert(root, arg);
      console.log(`Додано ${arg}`);
      break;
    case "del":
      root = deleteNode(root, arg);
      console.log(`Видалено ${arg}`);
      break;
    case "print":
      printTree(root);
      break;
    case "pre":
      preorder(root);
      console.log();
      break;
    case "max":
      console.log("Максимум:", findMax(root));
      break;
    case "exit":
      rl.close();
      return;
    default:
      console.log("Невідома команда");
  }
  console.log("\nВведи команду (add/del/print/pre/max/exit):");
}
