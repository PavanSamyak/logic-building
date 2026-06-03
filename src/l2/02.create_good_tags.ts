const arr = ["data", "science"];

let res = arr.map((res) => res.charAt(0).toUpperCase() + res.slice(1)).join("");

res = `#${res}`;

console.log(res);
