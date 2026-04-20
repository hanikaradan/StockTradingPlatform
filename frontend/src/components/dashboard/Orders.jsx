import React,{useState, useEffect} from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Orders = () => {

  const [orders,setOrders] = useState([])

useEffect(()=>{
  axios.get("http://localhost:3000/allOrders")
.then((res)=>{
  console.log(res.data);
  setOrders(res.data);
})
.catch((err)=>{
console.log(err);
});
}
,[])

  return (
      <>
      <h3>Orders ({orders.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Stock</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Mode</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order, index) => (
              <tr key={index}>
                <td>{order.name}</td>
                <td>{order.qty}</td>
                <td>{order.price}</td>
                <td
                  style={{
                    color: order.mode === "BUY" ? "green" : "red"
                  }}
                >
                  {order.mode}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};



export default Orders;
