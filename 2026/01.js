import { readFile } from "node:fs/promises";

// Day 1: Dusty Shed

function multiplyThreeMostCommonIds(containerIds) {
  let map = new Map();

  for (let i = 0; i < containerIds.length; i++) {
    if (map.has(containerIds[i])) {
      map.set(containerIds[i], map.get(containerIds[i]) + 1);
    } else {
      map.set(containerIds[i], 1);
    }
  }

  let threeMostCommonIds = [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);
  console.log(threeMostCommonIds);

  return threeMostCommonIds.reduce((acc, idObj) => acc * idObj[0], 1);
}

function multiplyThreeLeastCommonIds(containerIds) {
  let map = new Map();

  for (let i = 0; i < containerIds.length; i++) {
    if (map.has(containerIds[i])) {
      map.set(containerIds[i], map.get(containerIds[i]) + 1);
    } else {
      map.set(containerIds[i], 1);
    }
  }

  let threeLeastCommonIds = [...map.entries()]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3);
  console.log(threeLeastCommonIds);

  return threeLeastCommonIds.reduce((acc, idObj) => acc * idObj[0], 1);
}

async function main() {
  const containerIds = await readFile("./01-input.txt", "utf8").split(/\n/);

  let res = multiplyThreeLeastCommonIds(containerIds);
  console.log(res);
}

main();
