import React, { useEffect, useState } from "react";
import { getAllStocks } from "../services/api";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer, Legend
} from "recharts";



export default function MarketLiveChart(){

  const [history,setHistory] = useState([]);

  useEffect(()=>{
    load();

    // auto refresh every 3 sec (live market feel)
    const interval = setInterval(load,3000);
    return ()=> clearInterval(interval);

  },[]);

  async function load(){
    try{
      const data = await getAllStocks();

      // convert map → chart object
      const point = {
        time: new Date().toLocaleTimeString(),
        ...data
      };

      setHistory(prev=>{
        const updated = [...prev,point];

        // keep last 10 points only
        if(updated.length>10) updated.shift();

        return updated;
      });

    }catch(e){
      console.log("chart load failed");
    }
  }

  return (
    <div className="chart-card">
      <h3>📈 Live Market Prices</h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={history}>
          <CartesianGrid strokeDasharray="3 3"/>
          <XAxis dataKey="time"/>
          <YAxis/>
          <Tooltip/>
          <Legend/>

          <Line type="monotone" dataKey="AAPL" stroke="#2962ff"/>
          <Line type="monotone" dataKey="TSLA" stroke="#00c853"/>
          <Line type="monotone" dataKey="GOOGL" stroke="#ff6d00"/>
          <Line type="monotone" dataKey="INFY" stroke="#aa00ff"/>
          <Line type="monotone" dataKey="TCS" stroke="#d50000"/>
        </LineChart>
      </ResponsiveContainer>
      


    </div>
  );
}
