import React, { useState, useEffect } from "react";
import API from "../api";

const Orders = ({ products = [] }) => {

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [orders, setOrders] = useState([]);

  // FETCH ORDERS FROM DATABASE
  useEffect(() => {

    const fetchOrders = async () => {
      const res = await API.get("/orders");
      setOrders(res.data);
    };

    fetchOrders();

  }, []);

  // CREATE ORDER
  const handleCreateOrder = async () => {

    if (!selectedProduct) {
      alert("Select product");
      return;
    }

    const newOrder = {
      name: selectedProduct.name,
      price: selectedProduct.price,
      quantity: Number(quantity),
      total: selectedProduct.price * quantity,
      status: "Pending",
    };

    const res = await API.post("/orders", newOrder);

    setOrders([...orders, res.data]);
  };

  // DELETE ORDER
  const deleteOrder = async (id) => {

    await API.delete(`/orders/${id}`);

    setOrders(orders.filter((o) => o._id !== id));
  };

  return (
    <div>

      <h2>Create Order</h2>

      <div style={styles.form}>

        <select
          onChange={(e) =>
            setSelectedProduct(
              products.find((p) => p.name === e.target.value)
            )
          }
        >
          <option value="">Select Product</option>

          {products.map((p) => (
            <option key={p._id} value={p.name}>
              {p.name} - ₹{p.price}
            </option>
          ))}

        </select>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <button onClick={handleCreateOrder}>Create Order</button>

      </div>

      <h2 style={{ marginTop: "20px" }}>Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        <div style={styles.grid}>

          {orders.map((o) => (

            <div key={o._id} style={styles.card}>

              <h3>{o.name}</h3>
              <p>₹{o.price}</p>
              <p>Qty: {o.quantity}</p>
              <p>Total: ₹{o.total}</p>

              <button
                style={styles.delete}
                onClick={() => deleteOrder(o._id)}
              >
                Delete
              </button>

            </div>

          ))}

        </div>
      )}

    </div>
  );
};

const styles = {

  form:{
    display:"flex",
    gap:"10px",
    background:"white",
    padding:"20px",
    borderRadius:"10px",
  },

  grid:{
    display:"grid",
    gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",
    gap:"20px",
    marginTop:"20px",
  },

  card:{
    background:"white",
    padding:"15px",
    borderRadius:"10px",
  },

  delete:{
    background:"#ef4444",
    color:"white",
    border:"none",
    padding:"6px",
  }

};

export default Orders;