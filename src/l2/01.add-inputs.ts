let input = prompt("Please type your list of numbers with ',' in between: ");
let arr: number[] = input?.split(",").map(Number)!;

const val = arr.reduce(
	(previousValue, currentValue) => previousValue + currentValue,
);

console.log(val);
