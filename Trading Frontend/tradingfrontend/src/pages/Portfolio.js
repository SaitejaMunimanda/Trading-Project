import React, { useEffect, useState } from "react";
import { getPortfolio } from "../services/api";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid
} from "recharts";
import "../styles/Portfolio.css";

export default function Portfolio(){

  const [items,setItems] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");
  const [user,setUser] = useState(null);

  // read logged user once
  useEffect(()=>{
    const u = JSON.parse(localStorage.getItem("authUser"));
    setUser(u);
  },[]);


  // 🔥 LIVE REFRESH EVERY 5 SECONDS
  useEffect(()=>{
    if(!user) return;

    async function load(){
      try{
        const data = await getPortfolio(user.username);
        setItems(data);
        setLoading(false);
      }
      catch(e){
        setError("Failed to load portfolio");
        setLoading(false);
      }
    }

    load();
    const interval = setInterval(load,5000);

    return ()=> clearInterval(interval);

  },[user]);


  if(loading) return <div className="page"><h3>Loading portfolio...</h3></div>;
  if(error) return <div className="page"><h3>{error}</h3></div>;

  // SUMMARY
  const totalValue = items.reduce((a,b)=>a + Number(b.totalValue),0);
  const totalInvested = items.reduce((a,b)=>a + Number(b.avgPrice*b.quantity),0);
  const totalPL = totalValue - totalInvested;

  // PIE DATA
  const pieData = items.map(i=>({
    name:i.symbol,
    value:Number(i.totalValue)
  }));

  return (
    <div className="portfolio-page">

      <h2 className="title">📊 Portfolio</h2>

      {/* SUMMARY */}
      <div className="summary">
        <div className="card">
          <h4>Total Investment</h4>
          <p>₹{totalInvested.toFixed(2)}</p>
        </div>
        <div className="card">
          <h4>Current Value</h4>
          <p>₹{totalValue.toFixed(2)}</p>
        </div>
        <div className={`card ${totalPL>=0?'profit':'loss'}`}>
          <h4>Profit / Loss</h4>
          <p>₹{totalPL.toFixed(2)}</p>
        </div>
      </div>

      {/* CHARTS */}
      <div className="charts">

        {/* PIE */}
        <div className="chart-card">
          <h3>Allocation</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={100} label>
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={`hsl(${index*60},70%,55%)`} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* LINE */}
        <div className="chart-card">
          <h3>Value vs Invested</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={items}>
              <CartesianGrid strokeDasharray="3 3"/>
              <XAxis dataKey="symbol"/>
              <YAxis/>
              <Tooltip/>
              <Line type="monotone" dataKey="totalValue" stroke="#00c853"/>
              <Line type="monotone" dataKey={(d)=>d.avgPrice*d.quantity} stroke="#2962ff"/>
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* STOCK LIST */}
      <div className="portfolio-grid">
        {items.map(stock=>{
          const profit = stock.profitLoss >= 0;

          return (
            <div
              key={stock.symbol}
              className={`stock-card ${profit ? "up" : "down"}`}
            >
              <div className="stock-header">
                <h3>{stock.symbol}</h3>
                <span className={profit ? "profit-badge":"loss-badge"}>
                  {profit
                    ? `▲ +₹${stock.profitLoss}`
                    : `▼ -₹${Math.abs(stock.profitLoss)}`}
                </span>
              </div>

              <div className="stock-body">
                <p>Qty: <b>{stock.quantity}</b></p>
                <p>Buy: ₹{stock.avgPrice}</p>
                <p>Current: ₹{stock.currentPrice}</p>
                <p className="value">Value: ₹{stock.totalValue}</p>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
