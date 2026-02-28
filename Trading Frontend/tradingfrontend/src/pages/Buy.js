import React, { useEffect, useState } from "react";
import { getAllStocks, buyStock, fetchProfile } from "../services/api";
import "../styles/buy.css";

export default function Buy(){

  const [stocks,setStocks] = useState([]);
  const [selected,setSelected] = useState(null);
  const [qty,setQty] = useState("");
  const [msg,setMsg] = useState("");

  // LOAD ALL STOCKS FROM BACKEND
  useEffect(()=>{
    async function load(){
      try{
        const data = await getAllStocks();

        // convert {AAPL:180,...} -> array
        const list = Object.entries(data).map(([symbol,price])=>({
          symbol,
          price
        }));

        setStocks(list);
      }catch(e){
        setMsg("Failed to load stocks");
      }
    }
    load();
  },[]);

  function openBuy(symbol){
    const user = JSON.parse(localStorage.getItem("authUser"));
    if(!user){
      alert("Login first to buy stocks");
      return;
    }
    setSelected(symbol);
  }

  async function confirmBuy(){
  try{
    const user = JSON.parse(localStorage.getItem("authUser"));

    const trade = await buyStock(user.username, selected, Number(qty));

    // SUCCESS MESSAGE
    setMsg(`✅ Bought ${trade.quantity} shares of ${trade.symbol}`);

    // FETCH UPDATED USER
    const profile = await fetchProfile(user.username);

    // SAVE UPDATED USER
    localStorage.setItem("authUser", JSON.stringify(profile.data));

    // REFRESH NAVBAR
    window.dispatchEvent(new Event("auth"));

    setSelected(null);
    setQty("");

  }
  catch(e){
    setMsg("❌ " + e.message);
  }
}



  return (
    <div className="page">
      <h2>Buy Stocks</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map(s=>(
            <tr key={s.symbol}>
              <td>{s.symbol}</td>
              <td>₹{s.price}</td>
              <td>
                <button onClick={()=>openBuy(s.symbol)}>Buy</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <div className="buy-box">
          <h3>Buy {selected}</h3>
          <input
            type="number"
            placeholder="Enter quantity"
            value={qty}
            onChange={e=>setQty(e.target.value)}
          />
          <button onClick={confirmBuy}>Confirm Buy</button>
        </div>
      )}

      <p>{msg}</p>
    </div>
  );
}
