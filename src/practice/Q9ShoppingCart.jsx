// Q9. Shopping cart   [HARD | APPLY]
// Topics: Components, Props (including functions), State (arrays of objects),
//         Event handlers, Lists, Conditions in JSX
//
// TASK:
// 1. In ShoppingCart (the parent), make a state variable called cart that starts as [].
//    Each cart item looks like:  { id, name, price, qty }
// 2. Write these 3 functions in the parent:
//      addToCart(product)
//        - if the product is NOT in the cart, add { ...product, qty: 1 } to the end
//        - if it IS already in the cart, increase its qty by 1
//          (do not add a second row for the same product)
//      increaseQty(id) : qty + 1 for that item
//      decreaseQty(id) : qty - 1 for that item. If qty becomes 0,
//                        REMOVE the item from the cart.
// 3. Complete ProductItem. Props: product and onAdd.
//      Show:  <name> - ₹<price>  and a button "Add to cart" that calls props.onAdd()
//      (the "-" here is plain text in the output, keep it as it is)
// 4. Complete CartItem. Props: item, onIncrease, onDecrease.
//      Show an <li>:   <name> x <qty> = ₹<price * qty>
//      followed by a "+" button and a "-" button.
// 5. In the parent:
//      a) Render one ProductItem per product (key = product.id).
//      b) Under an <h3>Cart</h3>:
//           if cart is empty show a <p>:   Your cart is empty
//           otherwise render one CartItem per item inside a <ul> (key = item.id)
//      c) Calculate total (sum of price * qty of all items) and show:
//           <p>Total: ₹<total></p>
//      d) Delivery message in a <p>:
//           total is 500 or more : "Free delivery!"
//           total is above 0 but below 500 : "Add ₹<500 - total> more for free delivery"
//           cart is empty : no delivery message
//
// RULE: only the parent may use useState. Do not mutate the cart array or its objects.
//
// EXPECTED BEHAVIOUR:
//   Add "Headphones" twice : one row "Headphones x 2 = ₹600", "Free delivery!"
//   Add "Keychain" once to an empty cart : "Total: ₹50", "Add ₹450 more for free delivery"
//   Click "-" on a row with qty 1 : the row disappears


import { useState } from "react";

const products = [
  { id: 1, name: "Headphones", price: 300 },
  { id: 2, name: "Mouse", price: 250 },
  { id: 3, name: "Notebook", price: 80 },
  { id: 4, name: "Keychain", price: 50 },
];

function ProductItem(props) {
  return (
    <div>
      <p>
        {props.product.name} - ₹{props.product.price}
      </p>

      <button onClick={props.onAdd}>
        Add to cart
      </button>
    </div>
  );
}

function CartItem(props) {
  return (
    <li>
      {props.item.name} x {props.item.qty} = ₹
      {props.item.price * props.item.qty}

      <button onClick={props.onIncrease}>+</button>

      <button onClick={props.onDecrease}>-</button>
    </li>
  );
}

function ShoppingCart() {
  // 1. Cart state
  const [cart, setCart] = useState([]);

  // 2. Add product to cart
  function addToCart(product) {
    const existingItem = cart.find(
      (item) => item.id === product.id
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        { ...product, qty: 1 }
      ]);
    }
  }

  // 3. Increase quantity
  function increaseQty(id) {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );
  }

  // 4. Decrease quantity
  function decreaseQty(id) {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  // 5. Calculate total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div>
      {/* Products */}
      <h3>Products</h3>

      {products.map((product) => (
        <ProductItem
          key={product.id}
          product={product}
          onAdd={() => addToCart(product)}
        />
      ))}

      {/* Cart */}
      <h3>Cart</h3>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={() => increaseQty(item.id)}
              onDecrease={() => decreaseQty(item.id)}
            />
          ))}
        </ul>
      )}

      {/* Total */}
      <p>Total: ₹{total}</p>

      {/* Delivery message */}
      {total >= 500 && <p>Free delivery!</p>}

      {total > 0 && total < 500 && (
        <p>
          Add ₹{500 - total} more for free delivery
        </p>
      )}
    </div>
  );
}

export default ShoppingCart;
