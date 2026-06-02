// calculate avrage in arr

const i = prompt("input number with ',' inbewteen: ");
const arr = i?.split(",").map(Number)!;

const arrLnt = arr.length;
const total = arr.reduce((a, b) => a + b);
const mean = total / arrLnt;

console.log(Math.round(mean));
