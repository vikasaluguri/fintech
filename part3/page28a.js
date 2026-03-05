const products = [
    {id: 1, name: 'Product 1', price: 25},
    {id: 2, name: 'Product 2', price: 50},
    {id: 3, name: 'Product 3', price: 45},
]

//add product2 to cart using spread operator with a new key quantity and assign 1
// const cart = [
//     {...producs[1], quantity: 1}
// ]
// console.log(cart)
let cart = []
function displayProducts(){
    products.forEach((product) => console.log(product));
}
function addToCart(id){
    p=products.filter((product))
}