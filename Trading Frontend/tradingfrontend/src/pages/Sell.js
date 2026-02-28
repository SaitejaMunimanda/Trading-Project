import React, { useEffect, useState } from "react";
import { getPortfolio, sellStock, fetchProfile } from "../services/api";
//styling from buy.css

export default function Sell(){

  const [portfolio,setPortfolio] = useState([]);
  const [selected,setSelected] = useState(null);
  const [qty,setQty] = useState("");
  const [msg,setMsg] = useState("");

  // LOAD USER PORTFOLIO
  useEffect(()=>{
    async function load(){
      try{
        const user = JSON.parse(localStorage.getItem("authUser"));
        if(!user) return;

        const data = await getPortfolio(user.username);
        setPortfolio(data);
      }
      catch(e){
        setMsg("Failed to load portfolio");
      }
    }
    load();
  },[]);

  function openSell(stock){
    setSelected(stock);
  }

  async function confirmSell(){
    try{
      const user = JSON.parse(localStorage.getItem("authUser"));

      const trade = await sellStock(
        user.username,
        selected.symbol,
        Number(qty)
      );

      setMsg(`✅ Sold ${trade.quantity} shares of ${trade.symbol}`);

      // update balance
      const profile = await fetchProfile(user.username);
      localStorage.setItem("authUser", JSON.stringify(profile.data));
      window.dispatchEvent(new Event("auth"));

      // reload portfolio
      const updated = await getPortfolio(user.username);
      setPortfolio(updated);

      setSelected(null);
      setQty("");
    }
    catch(e){
      setMsg("❌ " + e.message);
    }
  }

  return (
    <div className="page">
      <h2>Sell Stocks</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Owned Qty</th>
            <th>Current Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {portfolio.map(stock=>(
            <tr key={stock.symbol}>
              <td>{stock.symbol}</td>
              <td>{stock.quantity}</td>
              <td>₹{stock.currentPrice}</td>
              <td>
                <button onClick={()=>openSell(stock)}>Sell</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div style={{marginTop:20}}>
          <h3>Sell {selected.symbol}</h3>
          <p>You own: {selected.quantity}</p>

          <input
            type="number"
            placeholder="Enter quantity"
            value={qty}
            onChange={e=>setQty(e.target.value)}
          />

          <button onClick={confirmSell}>Confirm Sell</button>
        </div>
      )}

      <p>{msg}</p>
    </div>
  );
}
