const products = [
    { name: "Cola", price: 1.20 },
    { name: "Chicken", price: 9 },
    { name: "Rice", price: 2 },
    { name: "Cheese", price: 3 },
    { name: "Tomahawk", price: 25 },
    { name: "Milk", price: 1.60 },
];



const productsMoreInfo = products.map((product, index) => {
    return {
        ...product,
        id: index + 1,
        inStock: true,
    };
});


console.log(productsMoreInfo)




/*

const varer = [
    { name: "Cola", price: 1.20 },
    { name: "Chicken", price: 9 },
    { name: "Rice", price: 2 },
    { name: "Cheese", price: 3 },
    { name: "Tomahawk", price: 25 },
    { name: "Milk", price: 1.60 },
];


function productsMoreInfo(product, index) {
  return {
    ...product,                  
    id: index + 1,         
    inStock: true,           
  };
}

const nyeVarer = varer.map(varerMedEkstra);

console.log(productsMoreInfo);

*/