const num = Number(prompt("Type which number you want to check: "));

function isEven(n: number) {
	const divRes = Math.abs(n % 2);
	switch (divRes) {
		case 0:
			return "The given number is even.";
		case 1:
			return "The given number is odd.";
	}
}

console.log(isEven(num));
