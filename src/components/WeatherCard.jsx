import React, { useEffect, useState } from "react";
import { Cloud, Sun, Wind } from "lucide-react";

const WeatherCard = ({ country }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  const WEATHER_API_KEY = "dc56c655b128b0248e76ca83f05bed01";
  useEffect(() => {
    if (!country) return;

    const fetchWeather = async () => {
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${country}&units=metric&appid=${WEATHER_API_KEY}`
        );
        const data = await res.json();
        console.log(data);
        
        setWeather(data);
      } catch (err) {
        console.error("Weather fetch failed", err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [country]);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow animate-pulse">
        Loading weather...
      </div>
    );
  }

  if (!weather || weather.cod !== 200) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow">
        Weather data unavailable
      </div>
    );
  }

  const temp = Math.round(weather.main.temp);
  const condition = weather.weather[0].main;
  const icon = weather.weather[0].icon;

  let suggestion = "Good time to explore 🌍";
  if (temp > 35) suggestion = "Too hot 🔥 Prefer mornings & evenings";
  if (temp < 10) suggestion = "Cold ❄️ Pack warm clothes";
  if (condition === "Rain") suggestion = "Rainy ☔ Carry rain gear";

  return (
    <div className="bg-white rounded-3xl p-6 shadow">
      <h3 className="text-2xl font-bold mb-4">
        Current Weather
      </h3>

      <div className="flex items-center gap-6">
        <img
          src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
          alt="weather"
        />

        <div>
          <p className="text-4xl font-extrabold">{temp}°C</p>
          <p className="text-gray-600 capitalize">{condition}</p>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-700 flex items-center gap-2">
        <Sun size={16} />
        <span>{suggestion}</span>
      </div>
    </div>
  );
};

export default WeatherCard;



