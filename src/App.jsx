import Header from './Header';
import Search from './Search';
import WeatherCard from './WeatherCard';

export default function Greeting() {

  return (
      <div class="app">
          <Header />
          <Search />
          <WeatherCard />
    </div>
  );
}
