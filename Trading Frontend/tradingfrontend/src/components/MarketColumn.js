import React from 'react';
import MarketCard from './MarketCard';

export default function MarketColumn({title, items, type}){
  return (
    <div className="market-column">
      <h3>{title}</h3>
      {items.map(i=> <MarketCard key={i.symbol} item={i} type={type} />)}
    </div>
  )
}
