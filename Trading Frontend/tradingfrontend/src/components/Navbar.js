import React, {useEffect, useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar(){
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(()=>{
    function readUser(){
      try{
        const u = JSON.parse(localStorage.getItem('authUser'));
        setUser(u);
      }catch(e){ setUser(null) }
    }

    readUser();
    // listen for custom auth event dispatched after login/logout
    window.addEventListener('auth', readUser);
    return ()=> window.removeEventListener('auth', readUser);
  },[])

  function logout(){
    localStorage.removeItem('authUser');
    localStorage.removeItem('authToken');
    // notify other listeners
    window.dispatchEvent(new Event('auth'));
    setUser(null);
    navigate('/');
  }

  return (
    <header className="navbar">
      <div className="container">
        <div className="brand"><Link to="/" style={{color:'#fff',textDecoration:'none'}}>MRU Trading Platform</Link></div>
        <nav className="nav">
          <Link to="/">Dashboard</Link>
          <Link to="/market">Market</Link>
          <a href="#">Users</a>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/transactions">Orders</Link>


        </nav>
        <div className="auth">
          {user ? (
            <>
              <span style={{marginRight:10}}>Hi, {user.username}</span>
              <button className="btn" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"><button className="btn">Login</button></Link>
              <Link to="/register" style={{marginLeft:8}}><button className="btn">Register</button></Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
