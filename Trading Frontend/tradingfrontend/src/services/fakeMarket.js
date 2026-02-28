function positivePercent(){
  return '+' + (Math.random()*8+0.5).toFixed(2) + '%';
}

function negativePercent(){
  return '-' + (Math.random()*8+0.5).toFixed(2) + '%';
}

function randomPrice(base){
  const change = (Math.random()*2-1);
  return (base + change).toFixed(2);
}

function randomVolume(){
  return (Math.random()*900+100).toFixed(1)+'M';
}

export function getFakeMarket(){

  return {

    // ✅ ONLY POSITIVE
    gainers: [
      { symbol: 'NCI', price: '$'+randomPrice(2.6), change: positivePercent() },
      { symbol: 'QVCGP', price: '$'+randomPrice(5.6), change: positivePercent() },
      { symbol: 'DXST', price: '$'+randomPrice(0.3), change: positivePercent() },
      { symbol: 'JFBRW', price: '$'+randomPrice(0.02), change: positivePercent() },
      { symbol: 'COCH', price: '$'+randomPrice(0.66), change: positivePercent() }
    ],

    // ❌ ONLY NEGATIVE
    losers: [
      { symbol: 'JRIA', price: '$'+randomPrice(0.02), change: negativePercent() },
      { symbol: 'UNX', price: '$'+randomPrice(3.1), change: negativePercent() },
      { symbol: 'LIMN', price: '$'+randomPrice(0.6), change: negativePercent() },
      { symbol: 'AILOW', price: '$'+randomPrice(0.02), change: negativePercent() },
      { symbol: 'UPB', price: '$'+randomPrice(14.6), change: negativePercent() }
    ],

    // 📊 ACTIVE STOCKS
    active: [
      { symbol: 'SOXS', price: '$'+randomPrice(1.6), volume: randomVolume() },
      { symbol: 'RENX', price: '$'+randomPrice(0.2), volume: randomVolume() },
      { symbol: 'QNCX', price: '$'+randomPrice(0.6), volume: randomVolume() },
      { symbol: 'KIDZ', price: '$'+randomPrice(0.19), volume: randomVolume() },
      { symbol: 'DXST', price: '$'+randomPrice(0.3), volume: randomVolume() }
    ]

  };
}
