import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getStockPrice, buyStock } from "../services/api";

export default function BuyStock(){

  const { symbol } = useParams();
  const navigate = useNavigate();

  const [price, setPrice] = useState(0);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    async function load(){
      try{
        const p = await getStockPrice(symbol);
        setPrice(p);
      }catch(err){
        alert("Failed to fetch price");
      }finally{
        setLoading(false);
      }
    }
    load();
  },[symbol]);

  async function handleBuy(){
    const user = JSON.parse(localStorage.getItem("authUser"));

    if(!user){
      alert("Please login first");
      navigate("/login");
      return;
    }

    try{
      const res = await buyStock({
        username: user.username,
        symbol: symbol,
        quantity: qty
      });

      alert(`Bought ${qty} shares of ${symbol}\nRemaining Balance: ₹${res.remainingBalance}`);

      // update stored user balance
      localStorage.setItem("authUser", JSON.stringify({
        ...user,
        balance: res.remainingBalance
      }));

      window.dispatchEvent(new Event("auth"));

      navigate("/");

    }catch(err){
      alert(err.message || "Buy failed");
    }
  }

  if(loading) return <div>Loading price...</div>;

  return (
    <div className="page">
      <h2>Buy {symbol}</h2>

      <div className="card">
        <p><b>Current Price:</b> ₹{price}</p>

        <label>Quantity:</label>
        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e)=>setQty(e.target.value)}
        />

        <p><b>Total:</b> ₹{price * qty}</p>

        <button className="btn" onClick={handleBuy}>
          Confirm Buy
        </button>
      </div>
    </div>
  );
}
