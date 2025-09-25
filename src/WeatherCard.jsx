export default function WeatherCard() {
  return (
    <section className="weather-card">
      <div className="weather-container">
        <header className="weather-header">
          <div className="location-info">
            <h2 className="city-name">Chandigarh</h2>
            <p className="region">Punjab, India</p>
          </div>
          <div className="time-info">
            <time className="current-time">2:00 PM</time>
            <span className="date">Today</span>
          </div>
        </header>

        <div className="weather-main">
          <div className="condition-display">
            <span className="condition-text">Condition : Sunny</span>
          </div>
        </div>

        <div className="weather-details">
          <div className="detail-item primary">
            <span className="detail-label">Temperature</span>
            <span className="detail-value temperature">26°C</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Feels Like</span>
            <span className="detail-value">30°C</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">65%</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Wind Speed</span>
            <span className="detail-value">12 km/h</span>
          </div>
        </div>

        <footer className="weather-footer">
          <div className="update-info">
            <span className="update-text">Updated Recently</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
