import axios from "axios";

interface User {
  id: string;
  name: string;
  age: number;
}

async function fetchUsers(): Promise<User[]> {
  const response = await fetch("http://localhost:8080/api/users");
  const data = await response.json();

  return data as User[];
}

fetchUsers().then((users) => users.forEach((user) => console.log(user)));

interface Order {
  id: number;
  price: number;
  status: string;
}

async function fetchOrders(): Promise<Order[]> {
  const { data } = await axios.get<Order[]>("http://localhost:8080/api/orders");
  return data;
}

fetchOrders().then((orders) => orders.forEach((order) => console.log(order)));
