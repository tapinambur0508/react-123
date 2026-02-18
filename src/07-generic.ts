interface Order {
  id: number;
  price: number;
  status: string;
}

interface Client {
  id: string;
  name: string;
  age: number;
}

interface OrderResponse {
  items: Order[];
  meta: {
    page: number;
    perPage: number;
    totalCount: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

interface ClientResponse {
  items: Client[];
  meta: {
    page: number;
    perPage: number;
    totalCount: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

interface APIResponse<T> {
  // also work for `type` keyword
  items: T[];
  meta: {
    page: number;
    perPage: number;
    totalCount: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

const clientResponse: APIResponse<Client> = {
  items: [
    {
      id: "ecc94ab6-6e41-4bdf-8ef6-f02d7bed746d",
      name: "Dave",
      age: 25,
    },
  ],
  meta: {
    page: 1,
    perPage: 20,
    totalCount: 1,
    hasNext: false,
    hasPrevious: false,
  },
};

function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}

getFirstElement<number>([1, 2, 3, 4]); // 1
getFirstElement<string>(["a", "b", "c", "d"]); // "a"
getFirstElement<{ id: number }>([{ id: 1 }, { id: 2 }, { id: 3 }]); // { id: 1 }

const result = getFirstElement(["Hello", 1, false, { id: 5 }]); // "Hello"
if (typeof result === "string") {
  console.log(result.toUpperCase());
}
