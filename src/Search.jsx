import { useState } from 'react';

export default function Search() {
  const apiKey = '2fcf46db21c3446084590545251909';
  const apiUrl = 'https://api.weatherapi.com/v1';
  const [city, setCity] = useState('');

  async function checkWeather() {
    const response = await fetch(
      `${apiUrl}/current.json?key=${apiKey}&q=${encodeURIComponent(city.trim())}`,
    );
    const data = await response.json();
    console.log(data);
  }

  return (
    <section className="search-section">
      <input
        type="text"
        placeholder="Enter city"
        className="search-input"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button className="search-button" onClick={checkWeather}>
        Search
      </button>
    </section>
  );
}
