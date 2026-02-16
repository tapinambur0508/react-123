/**
 * - Типізація функцій
 * - Типізація аргументів
 * - Тип значення, яке повертає функція
 * - Опціональні параметри
 */

{
  function sum(a: number, b: number): number {
    return a + b;
  }

  console.log(sum(1, 2));
  console.log(sum("Hello", "World")); // Error

  function greeting(name?: string) {
    if (name === undefined) {
      return `Hello, aliens`;
    }
    return `Hello, ${name}`;
  }

  greeting(); // Hello, aliens
  greeting("Dave"); // Hello, Dave

  function calculateTotalPrice(price: number, tax: number = 0.2) {
    return price + price * tax;
  }

  calculateTotalPrice(100);
  calculateTotalPrice(150, 0.3);
  calculateTotalPrice(150, 0);

  function log(message: string): void {
    console.log(message);
  }
}

{
  const sum = (a: number, b: number): number => {
    return a + b;
  };
}
