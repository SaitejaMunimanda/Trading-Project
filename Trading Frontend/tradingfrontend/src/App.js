import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Buy from './pages/Buy';
import Sell from './pages/Sell';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BuyStock from "./pages/BuyStock";
import Portfolio from "./pages/Portfolio";
import Transactions from "./pages/Transactions";
import Market from "./pages/Market";




function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />
        <main className="app-container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/buy" element={<Buy />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/buy/:symbol" element={<BuyStock />} />
            <Route path="/buy" element={<Buy />} />
            <Route path="/buy/:symbol" element={<BuyStock />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/transactions" element={<Transactions/>} />
            <Route path="/market" element={<Market/>}/>





          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
