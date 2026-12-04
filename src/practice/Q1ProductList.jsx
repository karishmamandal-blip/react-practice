// Q1. Product list with stock badge   [MEDIUM | APPLY]
// Topics: Components, Props, Lists with map() and filter(), Conditions in JSX
//
// TASK:
// 1. Complete the ProductCard component. It receives 3 props: name, price and inStock.
//      a) Show the name inside an <h3>.
//      b) If inStock is true, show a <p> with:   Price: ₹<price>
//      c) If inStock is false, do NOT show the price at all.
//         Show "Out of stock" inside a <span> with className "badge-out" instead.
// 2. In ProductList, use map() on the products array to render one ProductCard
//    for every product. Use product.id as the key.
//    Pass the 3 props one by one:  name={...}  price={...}  inStock={...}
// 3. Above the cards, show a <p> with:   3 of 5 products available
//    Both numbers must be calculated from the products array
//    (use filter() and .length). Do NOT type 3 or 5 yourself.
//
// TEST: change "Pen" to inStock: true. The top line must change to "4 of 5".
//
// EXPECTED OUTPUT:
//   3 of 5 products available
//   Notebook      Price: ₹60
//   Pen           Out of stock
//   Pencil Box    Price: ₹120
//   Eraser        Out of stock
//   Water Bottle  Price: ₹250


const products = [
  { id: 1, name: "Notebook", price: 60, inStock: true },
  { id: 2, name: "Pen", price: 10, inStock: false },
  { id: 3, name: "Pencil Box", price: 120, inStock: true },
  { id: 4, name: "Eraser", price: 5, inStock: false },
  { id: 5, name: "Water Bottle", price: 250, inStock: true },
];

function ProductCard({ name, price, inStock }) {
  return (
    <div>
      <h3>{name}</h3>

      {inStock ? (
        <p>Price: ₹{price}</p>
      ) : (
        <span className="badge-out">Out of stock</span>
      )}
    </div>
  );
}

function ProductList() {
  const availableCount = products.filter(
    (product) => product.inStock
  ).length;

  return (
    <div>
      <p>{availableCount} of {products.length} products available</p>

      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          inStock={product.inStock}
        />
      ))}
    </div>
  );
}

export default ProductList;
