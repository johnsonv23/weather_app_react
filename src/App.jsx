
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useState } from 'react';
import axios from 'axios';
import './App.css'
import SearchBox from './components/SearchBox';
import WeatherCard from './components/WeatherCard';
import ForecastList from './components/ForecastList';

function App() {

  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);


  const apiKey = "6976c6703a075e948d2b3607f71ea437";

  const fetchWeather = async (city) => {

    try {
      const res = await axios.get(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`);

      const data = res.data;
      const today = data.list[0];

      setWeather({
        city: data.city.name,
        temp: today.main.temp,
        desc: today.weather[0].description,
        humidity: today.main.humidity,
        wind: today.wind.speed,
      });

      //Filter forecast for next 5 days (one per day)
      const daily = data.list.filter((item) => item.dt_txt.includes("12:00:00")).map((day) => ({
        date: new Date(day.dt_txt).toLocaleDateString("en-US", { weekday: "short" }),
        temp: Math.round(day.main.temp),
        desc: day.weather[0].description,
        icon: day.weather[0].icon,
      }));

      setForecast(daily);
    } catch (error) {
      alert("City not found");
    };

  };

  return (
    <div className='min-h-screen bg-[#eee] flex flex-col items-center px-5'>

      <div className='flex w-full items-center justify-between'>
        <h1 className='text-blue-500 text-2xl font-bold mt-10'>🌦️ Weather Forecast</h1>
        <SearchBox onSearch={fetchWeather} />
      </div>

    

      {loading ? (
        <p className='text-white mt-6'>Loading ...</p>
      ) : (
        <>
          <WeatherCard weather={weather} />
          <ForecastList forecast={forecast} />      
          
        </>
      )}

    </div>
  )
}

export default App
