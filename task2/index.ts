interface Person {
	name: string;
	email: string;
	age: number;
}

class Employee implements Person {
	name: string;
	email: string;
	age: number;

	constructor (name: string, email: string, age: number){
		this.name = name;
		this.email = email;
		this.age = age;
	}

	displayInfo(){
		console.log("Employee: " + this.name + "\nEmail: " + this.email + "\nAge: " + this.age);
	}
}

const emp = new Employee("John Doe", "john.doe@example.com", 30);
emp.displayInfo();


function handleInput(input: string | number): void {
	switch (typeof input){
		case "string":
			console.log("You entered a string: " + input);
			break;
		case "number":
			console.log("You entered a number: " + input);
			break;
	}
}

handleInput("Hello World");
handleInput(42);


// 3. 
    // Create an abstract class Shape with an abstract method calculateArea()
    // Extend it with classes like Circle and Rectangle
    // Implement calculateArea in child classes

abstract class Shape {
	abstract calculateArea();
}

class Circle extends Shape {
	radius: number;
	constructor (radius: number) {
		super();
		this.radius = radius;
	}

	calculateArea(): number {
		return Math.PI * this.radius * this.radius;
	}
}

class Rectangle extends Shape {
	width: number;
	height: number;

	constructor (width: number, height: number) {
		super();
		this.width = width;
		this.height = height;
	}

	calculateArea():number {
		return this.width*this.height;
	}
}

const circle = new Circle(5);
console.log(`Circle Area: ${circle.calculateArea()}`);

const rectangle = new Rectangle(10, 20);
console.log(`Rectangle Area: ${rectangle.calculateArea()}`);
