import React from 'react';

export default function MarketCard({item, type}){
  const isChange = typeof item.change === 'string';
  const negative = isChange && item.change.trim().startsWith('-');

  return (
    <div className="market-card">
      <div className="left">
        <div className="symbol">{item.symbol}</div>
        <div className="price">{item.price}</div>
      </div>
      {type === 'active' ? (
        <div className="volume">Vol: {item.volume}</div>
      ) : (
        <div className={`change ${negative? 'down' : 'up'}`}>{item.change}</div>
      )}
    </div>
  )
}
