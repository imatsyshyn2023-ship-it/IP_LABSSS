const base = {
    info() {
        console.log("Магазин обєктку");
    }
};
function Product (name, price, category){
    this.name = name;
    this.price = price;
    this.category = category;
}
Product.prototype = Object.create(base);
Product.prototype.constructor = Product;

function Order (){
    this.products = [];
    this.total = 0;
}
Order.prototype = Object.create(base);
Order.prototype.constructor = Order;
Order.prototype.addProduct = function(product){
    this.products.push(product);
    this.total += product.price;
};

function Customer (name){
    this.name = name;
    this.orders = [];
}
Customer.prototype = Object.create(base);
Customer.prototype.constructor = Customer;
Customer.prototype.viewOrders = function(){
    console.log(`Customer: ${this.name}`);
    this.orders.forEach(order => {
        console.log(`Order Total: $${order.total.toFixed(2)}`);
        console.log('Products:');
        order.products.map(product => {
            console.log(`${product.name} ($${product.price.toFixed(2)})`);
        });
    });
}
const product1 = new Product('адідас', 999.99, 'Бренди');
const product2 = new Product('мерс', 199.99, 'Машини');
const product3 = new Product('ауді', 9.99, 'Машини');

const order1 = new Order();
order1.addProduct(product1);
order1.addProduct(product2);
order1.addProduct(product3);
const customer1 = new Customer('Petya');
customer1.orders.push(order1);
customer1.viewOrders();
product1.info();