import React from "react";
import MarketLiveChart from "../components/MarketLiveChart";
import EquityChart from "../components/EquityChart";

export default function Market(){
  return (
    <div className="page">
      <h2>📊 Market Overview</h2>
      <p>Live stock prices from trading engine</p>

      <MarketLiveChart/>
      <EquityChart />
    </div>
  );
}
