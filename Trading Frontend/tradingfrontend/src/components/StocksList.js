import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getStockPrice } from "../services/api";

export default function StocksList({ symbols = [], action = 'trade' }) {

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [messages, setMessages] = useState({});
  const navigate = useNavigate();

  // LOAD STOCK PRICES
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);

    Promise.all(
      symbols.map(symbol =>
        getStockPrice(symbol)
          .then(res => ({ symbol, data: res }))
          .catch(err => ({ symbol, data: { error: err.message || "Failed to load" } }))
      )
    )
      .then(results => {
        if (!mounted) return;
        setItems(results);
      })
      .catch(e => {
        if (mounted) setError(e.message || "Failed");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => { mounted = false };
  }, [symbols]);

  // TEMP MESSAGE
  function showTempMessage(symbol, text) {
    setMessages(prev => ({ ...prev, [symbol]: text }));
    setTimeout(() => {
      setMessages(prev => {
        const copy = { ...prev };
        delete copy[symbol];
        return copy;
      });
    }, 3500);
  }

  // BUY / SELL CLICK
  function handleActionClick(symbol){
  let user = null;

  try{
    user = JSON.parse(localStorage.getItem("authUser"));
  }catch(e){
    user = null;
  }

  // ❌ NOT LOGGED IN
  if(!user){
    alert("Please login to buy stock");
    navigate("/login");
    return;
  }

  // ✅ LOGGED IN → go to trade page
  navigate(`/buy/${symbol}`);
}

  // FORMAT PRICE FROM BACKEND RESPONSE
  function formatPrice(data) {
    if (!data) return '—';

    // backend returns: { symbol:"TCS", price:3900 }
    if (data.price !== undefined) return `₹${data.price}`;

    if (typeof data === 'number') return `₹${data}`;
    if (typeof data === 'string' && !isNaN(Number(data))) return `₹${Number(data)}`;

    return '—';
  }

  if (loading) return <div className="stocks-list">Loading stocks...</div>;
  if (error) return <div className="stocks-list">Error: {error}</div>;

  return (
    <div className="stocks-list">
      {items.map(item => (
        <div key={item.symbol} className="stock-row">

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div className="stock-symbol">{item.symbol}</div>

            <div className="stock-data">
              {item.data?.error
                ? item.data.error
                : formatPrice(item.data)}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={() => handleActionClick(item.symbol)}
              className="btn-small"
            >
              {action === 'buy'
                ? 'Buy'
                : action === 'sell'
                  ? 'Sell'
                  : 'Trade'}
            </button>

            {messages[item.symbol] && (
              <div style={{ color: '#c62828', fontSize: 13 }}>
                {messages[item.symbol]} <Link to="/login">Login</Link>
              </div>
            )}
          </div>

        </div>
      ))}
    </div>
  );
}
