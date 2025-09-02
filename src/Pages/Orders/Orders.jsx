import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../../Context/Context";


const Orders = () => {
  const [orders, setOrders] = useState([]);
 

  // const { updateCart } = useContext(CartContext);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("placedOrders")) || [];
    setOrders(saved);
    console.log(saved); 
  }, []); 

  const handleClick = () => {
    
    console.log("Button clicked");
  };
  let id = 0;
  return (
    <div className="container mt-4">
      <h2>Your Orders</h2>
      {orders.map((order) => (
        <div key={order.id} className="card mb-3">
          <div className="card-header d-flex justify-content-between align-items-center">
            <div>
              <h5>Order #{++id}</h5>
              <small>Date: {new Date(order.orderDate).toLocaleDateString()}</small>
              <span className="badge bg-success ms-2">Quiz Score: {order.quizScore}/5</span>
            </div>
            <h5 className="text-primary">Total: ₹{order.totalAmount}</h5>
          </div>
          <div className="card-body">
            {order.items.map((item, idx) => (
              <div key={idx} className="d-flex justify-content-between align-items-center border-bottom py-2">
                <div>
                  <h6>{item.title}</h6>
                  <small className="text-muted">{item.brand}</small>
                </div>
                <div>
                  <span>Qty: {item.quantity}</span>
                  <span className="ms-3">₹{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
export default Orders;