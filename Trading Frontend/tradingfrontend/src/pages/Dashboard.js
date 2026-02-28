import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import MarketOverview from '../components/MarketOverview';
import MarketLiveChart from "../components/MarketLiveChart";
import EquityChart from "../components/EquityChart";



const Dashboard = () => {

  const [user, setUser] = useState(null);

  // 🔥 Fetch latest user data from backend (DB)
  useEffect(() => {
  const stored = localStorage.getItem("authUser");
  if (!stored) return;

  const parsedUser = JSON.parse(stored);

  fetch(`http://localhost:8080/api/users/username/${parsedUser.username}`)
    .then(res => res.json())
    .then(res => {
      if(res.status){
        setUser(res.data);
        localStorage.setItem("authUser", JSON.stringify(res.data));
        window.dispatchEvent(new Event("auth"));
      }
    })
    .catch(() => setUser(parsedUser));
}, []);


  return (
    <div className="dashboard">

      {/* HERO SECTION */}
      <section className="hero">
        <h1>
          Welcome to MRU Trading Platform {user ? `, ${user.username}` : '🎓'}
        </h1>

        {user ? (
          <p>Welcome back — your balance: ₹ {user.balance}</p>
        ) : (
          <p>Full-Stack Trading Application Demo for Sai Teja</p>
        )}
      </section>


      {/* FEATURES */}
      <section className="features">
        <div className="container features-row">

          <Link to="/market" className="card-link">
          <div className="feature-card">
          <div className="icon">📊</div>
          <h4>Real-Time Market Data</h4>
          <p>Access live stock quotes powered by backend services.</p>
          </div>
          </Link>

          <div className="feature-card">
            <div className="icon">⚖️</div>
            <h4>Buy & Sell Stocks</h4>
            <p>Execute trades with real-time price validation.</p>

            <div className="feature-actions">
              <Link to="/buy" className="btn-small">Buy</Link>
              <Link to="/sell" className="btn-small btn-muted">Sell</Link>
            </div>
          </div>

          <Link to="/portfolio" className="card-link">
          <div className="feature-card">
            <div className="icon">💼</div>
            <h4>Portfolio Management</h4>
            <p>Track your investments with P&L calculations.</p>
          </div></Link>

          <Link to="/transactions" className="card-link">
          <div className="feature-card">
          <div className="icon">🧾</div>
          <h4>Transaction History</h4>
          <p>View all your buy & sell orders history.</p>
          </div>
          </Link>

        </div>
      </section>

      {/* MARKET OVERVIEW */}
      <MarketOverview />
      <MarketLiveChart />
      <EquityChart />


    </div>
  )
}

export default Dashboard;
