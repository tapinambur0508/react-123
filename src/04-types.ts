/**
 * - Union
 * - Літеральні типи ( "small", "medium", "large", "extralarge")
 */

let variable1: string | number = "Hello";
variable1 = 12345;
variable1 = false;

let variable2: string | null;
variable2 = null;

variable2 = "Hello";
variable2.toUpperCase();

let array1: (string | number | boolean)[] = [1, 2, 3, "Hello", false];
array1.push(null); // Error

type Status = "Active" | "Pending" | "Disabled" | "Banned";

let status1: Status = "Active";
status1 = "Pending";
console.log(status1.toUpperCase());

let status2: Status = "Disabled";

type IsManager = boolean;

type Student = {
  readonly name: string;
  course: string;
  readonly age: number;
  city: string;
  promocode?: string;
};
