function calculateArea(side1:number, side2:number):number {
	let area : number = side1 * side2;
	return area;
}

console.log(calculateArea(5, 6));

function sum(...nums: number[]): number {
	return nums.reduce((acc, val) => acc + val, 0);
}

console.log(sum(1, 2, 3));

enum WeekDay {
	Sunday,
	Monday,
	Tuesday,
	Wednesday,
	Thursday,
	Friday,
	Saturday
}

const todayIndex = new Date().getDay();
const today:WeekDay = todayIndex;
const todayName: string = WeekDay[today];
console.log(todayName);
