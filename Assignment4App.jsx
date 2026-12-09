import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CloudSun,
  Droplets,
  Loader2,
  Search,
  Sunrise,
  Sunset,
  Thermometer,
  Wind,
} from 'lucide-react';

const PRESET_CITIES = ['Bengaluru', 'London', 'Tokyo', 'New York', 'Paris'];

function mapWmoToOpenWeather(code, isDay) {
  const suffix = isDay ? 'd' : 'n';
  if (code === 0) return { label: 'Clear Sky', icon: `01${suffix}` };
  if (code <= 2) return { label: 'Partly Cloudy', icon: `02${suffix}` };
  if (code === 3) return { label: 'Overcast Clouds', icon: `04${suffix}` };
  if (code === 45 || code === 48) return { label: 'Mist / Fog', icon: `50${suffix}` };
  if (code >= 51 && code <= 67) return { label: 'Rain', icon: `10${suffix}` };
  if (code >= 71 && code <= 77) return { label: 'Snow', icon: `13${suffix}` };
  if (code >= 80 && code <= 82) return { label: 'Rain Showers', icon: `09${suffix}` };
  if (code >= 95) return { label: 'Thunderstorm', icon: `11${suffix}` };
  return { label: 'Cloudy', icon: `03${suffix}` };
}

function formatUnixTime(unixSeconds, timezoneOffsetSeconds = 0) {
  const date = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
  });
}

function formatIsoClock(isoString) {
  if (!isoString) return '--:--';
  const timePart = isoString.split('T')[1];
  if (!timePart) return isoString;
  const [hourStr, minStr] = timePart.split(':');
  const hour = Number(hourStr);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 || 12;
  return `${String(hour12).padStart(2, '0')}:${minStr} ${ampm}`;
}

function Assignment4App() {
  const [cityInput, setCityInput] = useState('Bengaluru');
  const [activeCity, setActiveCity] = useState('Bengaluru');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [iconError, setIconError] = useState(false);

  const fetchWeatherForCity = async (cityName) => {
    const trimmed = cityName.trim();
    if (!trimmed) {
      setError('Please enter a city name before searching.');
      return;
    }

    setLoading(true);
    setError('');
    setIconError(false);

    try {
      const owmKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

      if (owmKey) {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
            trimmed
          )}&appid=${encodeURIComponent(owmKey)}&units=metric`
        );
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error(`City "${trimmed}" was not found. Check spelling and try again.`);
          }
          throw new Error(`Weather service returned HTTP ${res.status}.`);
        }
        const data = await res.json();
        setWeather({
          city: data.name,
          country: data.sys?.country || '',
          temperature: Math.round(data.main.temp),
          feelsLike: Math.round(data.main.feels_like),
          humidity: data.main.humidity,
          windSpeed: Number((data.wind.speed * 3.6).toFixed(1)),
          condition: data.weather?.[0]?.description || 'Clear',
          iconCode: data.weather?.[0]?.icon || '01d',
          sunrise: formatUnixTime(data.sys.sunrise, data.timezone || 0),
          sunset: formatUnixTime(data.sys.sunset, data.timezone || 0),
          source: 'OpenWeatherMap API',
        });
      } else {
        const geoRes = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            trimmed
          )}&count=1&language=en&format=json`
        );
        if (!geoRes.ok) {
          throw new Error('Unable to reach geocoding service. Please try again.');
        }
        const geoData = await geoRes.json();
        const place = geoData.results?.[0];
        if (!place) {
          throw new Error(`City "${trimmed}" was not found. Please try another city name.`);
        }

        const wxRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code,is_day&daily=sunrise,sunset&timezone=auto`
        );
        if (!wxRes.ok) {
          throw new Error('Unable to fetch weather forecast for this location.');
        }
        const wxData = await wxRes.json();
        const current = wxData.current;
        const mapped = mapWmoToOpenWeather(current.weather_code, current.is_day === 1);

        setWeather({
          city: place.name,
          country: place.country_code || place.country || '',
          temperature: Math.round(current.temperature_2m),
          feelsLike: Math.round(current.apparent_temperature),
          humidity: current.relative_humidity_2m,
          windSpeed: Number(current.wind_speed_10m.toFixed(1)),
          condition: mapped.label,
          iconCode: mapped.icon,
          sunrise: formatIsoClock(wxData.daily?.sunrise?.[0]),
          sunset: formatIsoClock(wxData.daily?.sunset?.[0]),
          source: 'Live Weather API',
        });
      }
    } catch (err) {
      setWeather(null);
      setError(err instanceof Error ? err.message : 'Failed to load weather data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherForCity(activeCity);
  }, [activeCity]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!cityInput.trim()) {
      setError('Please enter a city name.');
      return;
    }
    if (cityInput.trim() === activeCity) {
      fetchWeatherForCity(activeCity);
    } else {
      setActiveCity(cityInput.trim());
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="flex flex-col gap-4 border-b border-slate-200 px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <CloudSun className="h-4 w-4 text-blue-600" />
            <span>Async API Integration · Fetch / useEffect / Error Handling</span>
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Weather Dashboard
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="flex w-full max-w-md items-center gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={cityInput}
              onChange={(e) => setCityInput(e.target.value)}
              placeholder="Search city (e.g. London, Mumbai)..."
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 focus:outline-2 focus:outline-blue-600"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60 whitespace-nowrap"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50 px-6 py-3">
        <span className="text-xs font-medium text-slate-500 mr-1">Quick Cities:</span>
        {PRESET_CITIES.map((city) => (
          <button
            key={city}
            type="button"
            onClick={() => {
              setCityInput(city);
              setActiveCity(city);
            }}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
              activeCity.toLowerCase() === city.toLowerCase()
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      <div className="p-6">
        {loading && (
          <div
            className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50 py-16"
            role="status"
            aria-live="polite"
          >
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <p className="mt-3 text-sm font-medium text-slate-700">
              Fetching live weather conditions for {activeCity}...
            </p>
          </div>
        )}

        {!loading && error && (
          <div
            className="flex flex-col items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-5 sm:flex-row sm:items-center"
            role="alert"
          >
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div>
                <h3 className="text-sm font-bold text-red-900">Weather Lookup Failed</h3>
                <p className="mt-0.5 text-sm text-red-700">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => fetchWeatherForCity(activeCity)}
              className="rounded-lg border border-red-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 whitespace-nowrap"
            >
              Retry Lookup
            </button>
          </div>
        )}

        {!loading && !error && weather && (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-slate-50 p-6 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  {weather.source} · Current Observation
                </p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">
                  {weather.city}
                  {weather.country ? `, ${weather.country}` : ''}
                </h3>
                <p className="mt-1 text-sm capitalize text-slate-600">
                  {weather.condition} · Feels like{' '}
                  <span className="font-mono font-semibold tabular-nums">
                    {weather.feelsLike}°C
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-slate-200 bg-white">
                  {!iconError ? (
                    <img
                      src={`https://openweathermap.org/img/wn/${weather.iconCode}@2x.png`}
                      alt={weather.condition}
                      className="h-16 w-16 object-contain"
                      referrerPolicy="no-referrer"
                      onError={() => setIconError(true)}
                    />
                  ) : (
                    <CloudSun className="h-9 w-9 text-blue-600" />
                  )}
                </div>
                <div className="font-mono text-4xl font-bold tracking-tight text-slate-900 tabular-nums">
                  {weather.temperature}°C
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Thermometer className="h-4 w-4 text-blue-600" />
                  <span>Temperature</span>
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                  {weather.temperature}°C
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Apparent {weather.feelsLike}°C
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Droplets className="h-4 w-4 text-blue-600" />
                  <span>Humidity</span>
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                  {weather.humidity}%
                </p>
                <p className="mt-1 text-xs text-slate-500">Relative moisture</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Wind className="h-4 w-4 text-blue-600" />
                  <span>Wind Speed</span>
                </div>
                <p className="mt-2 font-mono text-2xl font-bold text-slate-900 tabular-nums">
                  {weather.windSpeed} km/h
                </p>
                <p className="mt-1 text-xs text-slate-500">10m surface wind</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Sunrise className="h-4 w-4 text-amber-600" />
                  <span>Sunrise &amp; Sunset</span>
                </div>
                <div className="mt-2 space-y-1 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-normal text-slate-500">
                      <Sunrise className="h-3.5 w-3.5" /> Rise
                    </span>
                    <span>{weather.sunrise}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-normal text-slate-500">
                      <Sunset className="h-3.5 w-3.5" /> Set
                    </span>
                    <span>{weather.sunset}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Assignment4App;
