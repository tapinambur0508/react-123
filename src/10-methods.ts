interface User {
  name: string;
  sayHello(): void;
  sum(a: number, b: number): number;
  multiply: (a: number, b: number) => number;
}

const user: User = {
  name: "Dave",
  sayHello() {
    console.log(`Hi, I am ${this.name}`);
  },
  sum(a, b) {
    return a + b;
  },
  multiply: (a, b) => {
    return a * b;
  },
};

user.sayHello();
