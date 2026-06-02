const str = prompt("please type what you want to reverse: ");

const strArr = str!.split("").reverse();
let newStr = "";
strArr.map((i) => (newStr = newStr + i));

console.log(newStr);
