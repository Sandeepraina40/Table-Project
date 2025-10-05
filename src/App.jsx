import React, { useEffect, useState } from "react";
import "./App.css";

const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

const App = () => {
  const [coins, setCoins] = useState([]);
  const [filteredCoins, setFilteredCoins] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // ---------------------------
  // Fetch data using .then()
  // ---------------------------
  const fetchDataThen = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setCoins(data);
        setFilteredCoins(data);
      })
      .catch((err) => console.error("Error fetching data with .then:", err));
  };

  // ---------------------------
  // Fetch data using async/await
  // ---------------------------
  const fetchDataAsync = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setCoins(data);
      setFilteredCoins(data);
    } catch (error) {
      console.error("Error fetching data with async/await:", error);
    }
  };

  useEffect(() => {
    // You can switch between these two to demonstrate both
    fetchDataThen();
    // fetchDataAsync();
  }, []);

  // ---------------------------
  // Search Functionality
  // ---------------------------
  const handleSearch = () => {
    const result = coins.filter(
      (coin) =>
        coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCoins(result);
  };

  // ---------------------------
  // Sort by Market Cap
  // ---------------------------
  const sortByMarketCap = () => {
    const sorted = [...filteredCoins].sort(
      (a, b) => b.market_cap - a.market_cap
    );
    setFilteredCoins(sorted);
  };

  // ---------------------------
  // Sort by % Change
  // ---------------------------
  const sortByPercentage = () => {
    const sorted = [...filteredCoins].sort(
      (a, b) =>
        b.price_change_percentage_24h - a.price_change_percentage_24h
    );
    setFilteredCoins(sorted);
  };

  return (
    <div className="app-container">
      <h1 className="title">Crypto Market</h1>

      <div className="controls">
        <input
          type="text"
          placeholder="Search By Name or Symbol"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={sortByMarketCap}>Sort By Mkt Cap</button>
        <button onClick={sortByPercentage}>Sort by Percentage</button>
      </div>

      <table className="crypto-table">
        <thead>
          <tr>
            <th>Coin</th>
            <th>Symbol</th>
            <th>Price</th>
            <th>Total Volume</th>
            <th>Change (24h)</th>
            <th>Market Cap</th>
          </tr>
        </thead>
        <tbody>
          {filteredCoins.map((coin) => (
            <tr key={coin.id}>
              <td className="coin-info">
                <img src={coin.image} alt={coin.name} />
                <span>{coin.name}</span>
              </td>
              <td>{coin.symbol.toUpperCase()}</td>
              <td>${coin.current_price.toLocaleString()}</td>
              <td>${coin.total_volume.toLocaleString()}</td>
              <td
                style={{
                  color:
                    coin.price_change_percentage_24h >= 0
                      ? "lightgreen"
                      : "red",
                }}
              >
                {coin.price_change_percentage_24h.toFixed(2)}%
              </td>
              <td>${coin.market_cap.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
