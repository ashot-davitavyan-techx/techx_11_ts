function reverseArray<Type>(arr: Type[]): Type[] {
	return arr.reverse();
}

console.log(reverseArray([1, 2, 3, 4, 5]));

interface User {
	id: number;
	name: string;
	email: string;
}

type userPick = Pick<User, "id" | "name">;

const user: userPick = {
	id: 1,
	name: "John"
};

console.log(user);
