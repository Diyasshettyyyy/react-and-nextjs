//1
const products=[
    {id:1,name:"phone",price:800},
    {id:2,name:"mouse",price:40},
    {id:3,name:"laptop",price:1200},
]

const updatedProducts= products.map(product =>
    product.price>500
    ?{
        ...product,
        discountedPrice:product.price*0.8
    }
    :product
);
console.log(updatedProducts);


//2
const students = [
  { name: "Ali", marks: 75 },
  { name: "Sara", marks: 45 },
  { name: "John", marks: 90 }
];

const results=students.map(student=>({
        ...student,
        status:student.marks>=50?"pass":"fail"
}));
console.log(results);


//3
const inventory = [
  { item: "Pen", quantity: 10 },
  { item: "Notebook", quantity: 5 },
  { item: "Pencil", quantity: 8 }
];

const updatedInventory = inventory.map(inventory=>({
    ...inventory,
    quantity:inventory.quantity *2
}));
console.log(updatedInventory);


//4
const users = [
  { firstName: "Ali", lastName: "Khan" },
  { firstName: "Sara", lastName: "Ahmed" }
];

const updatedUserDetails = users.map(user=>({
    ...user,
    fulName:user.firstName +" "+user.lastName
}));
console.log(updatedUserDetails);

//5:mark high priority orders
const orders = [
  { id: 1, total: 250 },
  { id: 2, total: 80 },
  { id: 3, total: 150 }
];

const updatedOrders=orders.map(order=>({
    ...order,
    priority: order.total>=200?"true":"false"
}));
console.log(updatedOrders);
