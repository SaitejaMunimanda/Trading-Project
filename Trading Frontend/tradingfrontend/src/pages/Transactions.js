import React, { useEffect, useState } from "react";
import { getTransactions } from "../services/api";
import "../styles/Transactions.css";

export default function Transactions(){

  const [orders,setOrders] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");

  useEffect(()=>{
    async function load(){
      try{
        const user = JSON.parse(localStorage.getItem("authUser"));
        if(!user){
          setError("Login first");
          return;
        }

        const data = await getTransactions(user.username);
        setOrders(data);
      }
      catch(e){
        setError("Failed to load transactions");
      }
      finally{
        setLoading(false);
      }
    }

    load();
  },[]);


  if(loading) return <div className="page"><h3>Loading orders...</h3></div>;
  if(error) return <div className="page"><h3>{error}</h3></div>;

  return (
    <div className="transactions-page">

      <h2 className="title">📑 Order History</h2>

      <table className="orders-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Symbol</th>
            <th>Type</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((o,i)=>(
            <tr key={i} className={o.type==="BUY" ? "buy-row":"sell-row"}>
              <td>{new Date(o.createdAt).toLocaleString()}</td>
              <td><b>{o.symbol}</b></td>
              <td>
                <span className={`badge ${o.type==="BUY"?"buy":"sell"}`}>
                  {o.type}
                </span>
              </td>
              <td>{o.quantity}</td>
              <td>₹{o.price}</td>
              <td>₹{o.totalAmount}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
