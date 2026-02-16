/**
 * - Прості типи: any, number, string, boolean, null, undefined
 * - Явна та неявна типізція. Виведення типів
 */
{
  let username: string;
  let age: number;

  username = "dave0211";
  // username = 123; // Error

  age = 20;
  // age = [20, 30, 40]; // Error

  let isOnline: boolean;
  isOnline = true;
  // isOnline = 123; // Error
}

{
  let username: string = "dave0211";
  username = "dave_norton";
  // username = false; // Error

  let age = 20;
  // age = "Hello, World"; // Error

  let var1: undefined = undefined;
  // var1 = "Hello"; // Error

  let var2: null = null;
  // var2 = "Hello"; // Error

  let var3: any;
  var3.toUpperCase();
}
