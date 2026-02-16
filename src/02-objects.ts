/**
 * - Типізація об'єктів
 * - Використання interface
 * - Опціональні (?) та readonly поля
 */
const product1: {
  title: string;
  price: number;
  isFavorite: boolean;
} = {
  title: "lemon",
  price: 50,
  isFavorite: false,
};

interface Student {
  readonly name: string;
  course: string;
  readonly age: number;
  city: string;
  promocode?: string;
}

const student1: Student = {
  name: "Dave",
  age: 20,
  city: "Kyiv",
  course: "React",
  promocode: "promo125",
};

const student2: Student = {
  age: 19,
  city: "",
  course: "HTML + CSS",
  name: "Mary",
  promocode: 12345, // Error
};

student1.course = "Node.js";
student1.unknown; // Error

console.log(student1.name);
student1.name = "Richard";

console.log(student1.age);
student1.age = 30;

student1.promocode?.toUpperCase();
