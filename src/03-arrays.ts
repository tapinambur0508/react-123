/**
 * - Типізація масивів: тип[] та Array<тип>
 * - Підказки методів та властивостей
 * - Типізація масиву об'єктів
 */
{
  const products: string[] = ["apple", "banana", "cherry", "lemon"];
  // const products: Array<string> = ["apple", "banana", "cherry", "lemon"];
  products.push("watermelon");
  products.push(1);

  const grades: number[] = [1, 2, 3, 4, 5];
  grades.push("Hello");
}

{
  interface Product {
    title: string;
    price: number;
    isFavorite: boolean;
  }

  const products: Product[] = [
    {
      title: "lemon",
      price: 50,
      isFavorite: false,
    },
    {
      title: "apple",
      price: 30,
      isFavorite: true,
    },
    {
      title: "banana",
      price: 100,
      isFavorite: false,
    },
  ];

  const prices: number[] = products.map((product) => product.price);
}

// Matrix
{
  const matrix1: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];

  const matrix2: Array<Array<number>> = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
}
