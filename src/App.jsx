import React, { useEffect, useState } from 'react'
import Tablerow from './Tablerow'
const App = () => {
    const [crypdata,setData]=useState([]);


      useEffect(()=>{
          fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false")
          .then((res)=>res.json())
          .then((data)=>setData(data))
          .catch((err) => console.log("Error:", err));
      },[])
  return (
    <div>
     
      <div style={{ padding: "20px" }}>
      <h2>Top 10 Cryptocurrencies</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Logo</th>
            <th>Name</th>
            <th>Symbol</th>
            <th>Current Price (USD)</th>
            <th>Market Cap</th>
          </tr>
        </thead>

        <tbody>
          {crypdata.map((coin) => (
            <Tablerow key={coin.id} coin={coin} />
          ))}
        </tbody>
      </table>
    </div>
    </div>
  )
}

export default App
