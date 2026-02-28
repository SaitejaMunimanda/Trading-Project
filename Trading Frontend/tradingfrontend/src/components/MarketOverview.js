import React, {useEffect, useState} from 'react';
import { getFakeMarket } from '../services/fakeMarket';
import MarketColumn from './MarketColumn';

export default function MarketOverview(){

  const [data,setData]=useState(null);

  useEffect(()=>{

    function load(){
      setData(getFakeMarket());
    }

    load(); // first load
    const interval=setInterval(load,3000); // refresh every 3 sec

    return ()=>clearInterval(interval);

  },[]);

  if(!data) return <div className="loading">Connecting to live market...</div>;

  return (
    <section className="market-overview">
      <h2>📊 Live Market Overview</h2>

      <div className="columns">

        <MarketColumn title="Top Gainers" items={data.gainers} type="gainers" />
        <MarketColumn title="Top Losers" items={data.losers} type="losers" />
        <MarketColumn title="Most Active" items={data.active} type="active" />

      </div>
    </section>
  );
}
