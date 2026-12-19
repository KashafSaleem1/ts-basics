function checkBill(price :number,quantity:number):number{
    return price*quantity;
}
function coffeeFlavour(flavour:string):string{
    return `The flavour of the coffee is ${flavour}`;}
    console.log(checkBill(56,98));
    console.log(coffeeFlavour("Latte"));
    interface user{
        name:string;
        age:number;
        email:string;
    }
    interface Product{
        name:string;
        price:number;
    }
    const products:Product[]=[
        {name:"Cake",price:500},
        {name:"coffee",price:300},
        {name:"pasta",price:150},
        {name:"piza",price:1000},
    ]
    function filterCheapProducts(products: Product[], maxPrice: number): Product[] {
        return products.filter(product => product.price <= maxPrice);
    }
  


console.log(filterCheapProducts(products, 500));            
function getMessage(): Promise<string> {
    return Promise.resolve("Hello");
}
getMessage().then((msg) => {
  console.log(msg);
});
type Status = "pending" | "completed" | "failed";
let myOrder: Status = "pending";
console.log(myOrder);
function showValue(value: string | number) {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value.toFixed(2));
    }
}
function showItem(item: Coffee | Cake) {
    if ("flavour" in item) {
        console.log(item.flavour);
    } else {
        console.log(item.layers);
    }
}
interface PendingOrder {
    status: "pending";
    orderNumber: number;
}

interface CompletedOrder {
    status: "completed";
    deliveryDate: string;
}

interface FailedOrder {
    status: "failed";
    reason: string;
}type Order = PendingOrder | CompletedOrder | FailedOrder;
function checkOrder(order: Order) {
    if (order.status === "pending") {
        console.log(order.orderNumber);
    }
    else if (order.status === "completed") {
        console.log(order.deliveryDate);
    }
    else {
        console.log(order.reason);
    }
}