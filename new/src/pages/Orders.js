function Orders() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  return (
    <div>
      <h2>Orders</h2>
      {orders.map(o => (
        <div key={o.orderId}>
          {o.user} - ₹{o.total}
        </div>
      ))}
    </div>
  );
}

export default Orders;
