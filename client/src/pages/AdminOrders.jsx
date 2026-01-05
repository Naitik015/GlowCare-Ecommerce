import { useEffect, useState } from "react";
import Navbar from "../components/Anavbar"; 
const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
  const token = localStorage.getItem("adminToken");

  if (!token) {
    window.location.href = "/admin/login";
    return;
  }

  fetch("http://localhost:5000/api/orders", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
    .then(res => {
      if (res.status === 401) {
        localStorage.removeItem("adminToken");
        window.location.href = "/admin/login";
      }
      return res.json();
    })
    .then(data => setOrders(data));
}, []);


  return (
    <>
      <Navbar />
      <div style={{ padding: 30 }}>
        <h2>Admin – Orders</h2>

        {orders.map(order => (
          <div
            key={order._id}
            style={{
              border: "1px solid #ccc",
              marginBottom: 20,
              padding: 16,
              borderRadius: 6,
            }}
          >
            <h4>{order.customer?.name || "Unknown Customer"}</h4>
            <p>Email: {order.customer?.email || "N/A"}</p>
            <p>Address: {order.customer?.address || "N/A"}</p>

            <p><b>Payment:</b> {order.paymentMethod}</p>
            <p><b>Status:</b> {order.paymentStatus}</p>
            <p><b>Total:</b> ₹{order.totalAmount}</p>

            <ul>
              {order.items.map((i, idx) => (
                <li key={idx}>
                  {i.name} × {i.quantity}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
};

export default AdminOrders;
