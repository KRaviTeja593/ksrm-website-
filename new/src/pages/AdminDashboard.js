function AdminDashboard() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div>
      <h2>Admin Dashboard</h2>

      <h3>Users</h3>
      {users.map(u => <div key={u.id}>{u.name}</div>)}

      <h3>Orders</h3>
      {orders.map(o => <div key={o.orderId}>₹{o.total}</div>)}
    </div>
  );
}

export default AdminDashboard;
