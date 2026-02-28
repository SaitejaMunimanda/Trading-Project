import React, { useEffect, useState } from "react";
import {
  LineChart, Line, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";

export default function EquityChart(){

  const [data,setData] = useState([]);

  useEffect(()=>{

    // fake portfolio
    const portfolio = [
      { symbol:"AAPL", qty:5, price:180 },
      { symbol:"TSLA", qty:3, price:250 },
      { symbol:"GOOGL", qty:2, price:130 },
      { symbol:"INFY", qty:10, price:1500 }
    ];

    let totalValue =
      portfolio.reduce((sum,s)=> sum + s.qty*s.price ,0);

    const interval = setInterval(()=>{

      // simulate market movement (-2% to +2%)
      portfolio.forEach(stock=>{

  let percentMove;

  const r = Math.random();

  // 70% normal movement
  if(r < 0.7){
    percentMove = (Math.random()*2 - 1) / 100; // ±1%
  }

  // 25% strong movement
  else if(r < 0.95){
    percentMove = (Math.random()*10 - 5) / 100; // ±5%
  }

  // 5% market spike/crash
  else{
    percentMove = (Math.random()*24 - 12) / 100; // ±12%
  }

  stock.price += stock.price * percentMove;

});


      totalValue =
        portfolio.reduce((sum,s)=> sum + s.qty*s.price ,0);

      const point = {
        time: new Date().toLocaleTimeString(),
        balance: Math.round(totalValue)
      };

      setData(prev=>{
        const updated=[...prev,point];
        if(updated.length>20) updated.shift();
        return updated;
      });

    },2000);

    return ()=>clearInterval(interval);

  },[]);

  return(
    <div className="chart-card">
      <h3>📈 Live Profit / Loss</h3>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3"/>
          <XAxis dataKey="time"/>
          <YAxis/>
          <Tooltip/>

          <Line
            type="monotone"
            dataKey="balance"
            stroke="#00c853"
            strokeWidth={3}
            dot={false}
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
