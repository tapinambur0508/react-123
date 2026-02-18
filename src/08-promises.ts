interface Order {
  id: number;
  price: number;
  status: string;
}

function getOrders(): Promise<Order[]> {
  return new Promise((resolve) => {
    const orders: Order[] = [
      { id: 1, price: 100, status: "Active" },
      { id: 2, price: 50, status: "Completed" },
    ];

    resolve(orders);
  });
}

getOrders()
  .then((orders) => {
    const statuses = orders.map((order) => order.status);
  })
  .catch((error) => console.error(error));
