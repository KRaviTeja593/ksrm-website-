import { useState } from "react";
import products from "../Data/Products";

function Products() {
  const [category, setCategory] = useState("All");
  const user = JSON.parse(localStorage.getItem("currentUser"));

  const addToCart = (product) => {
    const key = `cart_${user.id}`;
    const cart = JSON.parse(localStorage.getItem(key)) || [];
    const item = cart.find(i => i.id === product.id);
    if (item) item.qty += 1;
    else cart.push({ ...product, qty: 1 });
    localStorage.setItem(key, JSON.stringify(cart));
  };

  return (
    <div>
      <h2>Products</h2>
      <select onChange={e => setCategory(e.target.value)}>
        <option>All</option>
        <option>Mobiles</option>
        <option>Electronics</option>
        <option>Fashion</option>
        <option>Sports</option>
        <option>Home Appliances</option>
      </select>

      {products
        .filter(p => category === "All" || p.category === category)
        .map(p => (
          <div key={p.id}>
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
    </div>
  );
}

export default Products;
