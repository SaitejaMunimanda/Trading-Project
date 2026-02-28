// Dummy API service for market overview
export function fetchMarketOverview(){

  const stocks = [
    { symbol:'NCI', price:2.91, change:-1.97, volume:120 },
    { symbol:'QVCGP', price:5.65, change:9.01, volume:450 },
    { symbol:'DXST', price:0.31, change:-8.46, volume:920 },
    { symbol:'JFBRW', price:0.89, change:-1.05, volume:200 },
    { symbol:'COCH', price:0.64, change:-7.18, volume:310 },

    { symbol:'JRIA', price:0.83, change:-4.98, volume:150 },
    { symbol:'UNX', price:3.59, change:-1.72, volume:800 },
    { symbol:'LIMN', price:0.97, change:5.86, volume:620 },
    { symbol:'AILOW', price:0.86, change:-4.13, volume:450 },
    { symbol:'UPB', price:13.96, change:0.54, volume:300 },

    { symbol:'SOXS', price:2.57, change:1.2, volume:940 },
    { symbol:'RENX', price:0.25, change:-2.1, volume:314 },
    { symbol:'QNCX', price:1.44, change:3.5, volume:757 },
    { symbol:'KIDZ', price:0.26, change:-1.4, volume:824 },
  ];

  // 🟢 ONLY POSITIVE
  const gainers = stocks
    .filter(s => s.change > 0)
    .sort((a,b) => b.change - a.change)
    .slice(0,5);

  // 🔴 ONLY NEGATIVE
  const losers = stocks
    .filter(s => s.change < 0)
    .sort((a,b) => a.change - b.change)
    .slice(0,5);

  // 📊 HIGH VOLUME
  const active = stocks
    .sort((a,b)=> b.volume - a.volume)
    .slice(0,5);

  return Promise.resolve({gainers, losers, active});
}

const BASE_URL = "http://localhost:8080/api";


// ================= USER =================

export async function loginUser(data){
  const res = await fetch(`${BASE_URL}/users/login`,{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function registerUser(data){
  const res = await fetch(`${BASE_URL}/users/register`,{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

// 🔥 fetch latest user profile (balance + username)
export async function fetchProfile(username){

  const res = await fetch(`http://localhost:8080/api/users/username/${username}`);

  const json = await res.json();

  if(!res.ok) throw new Error(json.message);

  return json; // contains {status,message,data}
}





// ================= STOCK =================

export async function getStockPrice(symbol){
  const res = await fetch(`${BASE_URL}/stocks/${symbol}`);
  if(!res.ok) throw new Error("Failed to fetch stock price");
  return res.json();
}



// ================= TRADING =================

// BUY STOCK
// BUY STOCK
export async function buyStock(username, symbol, quantity) {

  const res = await fetch("http://localhost:8080/api/trading/buy", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      username: username,
      symbol: symbol,
      quantity: quantity
    })
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Transaction failed");
  }

  return data;
}



// -------- GET USER PORTFOLIO ----------
export async function getPortfolio(username){
  const res = await fetch(`${BASE_URL}/trading/portfolio/${username}`);
  if(!res.ok) throw new Error("Failed to load portfolio");
  return res.json();
}

// -------- SELL STOCK ----------
export async function sellStock(username, symbol, quantity){
  const res = await fetch(`${BASE_URL}/trading/sell`,{
    method:"POST",
    headers:{ "Content-Type":"application/json" },
    body:JSON.stringify({ username, symbol, quantity })
  });

  if(!res.ok){
    const txt = await res.text();
    throw new Error(txt || "Sell failed");
  }

  return res.json();
}

// ---------- TRANSACTIONS ----------
export async function getTransactions(username){
  const res = await fetch(`${BASE_URL}/trading/transactions/${username}`);

  if(!res.ok){
    throw new Error("Failed to load transactions");
  }

  return res.json();
}


// GET ALL STOCKS
export async function getAllStocks(){
  const res = await fetch("http://localhost:8080/api/stocks");
  if(!res.ok) throw new Error("Failed to load stocks");
  return res.json();
}

