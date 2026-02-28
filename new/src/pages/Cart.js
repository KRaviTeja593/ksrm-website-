function Cart() {
  const user = JSON.parse(localStorage.getItem("currentUser"));
  const key = `cart_${user.id}`;
  const cart = JSON.parse(localStorage.getItem(key)) || [];

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div>
      <h2>Cart</h2>
      {cart.map(i => (
        <div key={i.id}>
          {i.name} x {i.qty} = ₹{i.price * i.qty}
        </div>
      ))}
      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;
