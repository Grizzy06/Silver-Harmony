import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Cloud,
  CloudRain,
  Droplets,
  MapPin,
  RefreshCw,
  Sun,
  Wind,
} from 'lucide-react';
import {
  DAYS_OF_WEEK,
  DayKey,
  WEEKLY_SCHEDULE,
} from '../data/clubData';

interface CityOption {
  id: string;
  label: string;
  lat: number;
  lon: number;
}

const CITY_OPTIONS: CityOption[] = [
  { id: 'hanoi', label: 'Hanoi', lat: 21.0285, lon: 105.8542 },
  { id: 'hcmc', label: 'Ho Chi Minh City', lat: 10.7769, lon: 106.7009 },
  { id: 'danang', label: 'Da Nang', lat: 16.0544, lon: 108.2022 },
];

interface WeatherSnapshot {
  temperature: number;
  humidity: number;
  windSpeed: number;
  weatherCode: number;
  aqi: number;
  updatedAt: string;
  source: 'live' | 'fallback';
}

const FALLBACK_WEATHER: WeatherSnapshot = {
  temperature: 24,
  humidity: 62,
  windSpeed: 9,
  weatherCode: 1,
  aqi: 34,
  updatedAt: 'Updated just now',
  source: 'fallback',
};

function describeWeather(code: number): { label: string; kind: 'sun' | 'cloud' | 'rain' } {
  if (code <= 1) return { label: 'Gentle Sunshine & Clear Breeze', kind: 'sun' };
  if (code <= 3) return { label: 'Soft Sun & Light Clouds', kind: 'cloud' };
  if (code >= 51) return { label: 'Refreshing Shower Outside', kind: 'rain' };
  return { label: 'Calm & Mild', kind: 'sun' };
}

function describeAqi(aqi: number): string {
  if (aqi <= 50) return 'Good · Fresh Garden Air';
  if (aqi <= 100) return 'Moderate · HEPA Filtered Indoors';
  return 'Elevated · Indoor HEPA Sanctuary Advised';
}

function getWellnessAdvisory(weather: WeatherSnapshot): {
  headline: string;
  guidance: string;
} {
  const { kind } = describeWeather(weather.weatherCode);
  if (kind === 'rain') {
    return {
      headline: `${weather.temperature}°C & Soft Rain — Cozy Indoor Salon Morning`,
      guidance:
        'Morning Tai Chi moves seamlessly into our sunlit oak studio, followed by complimentary warm ginger-chrysanthemum tea in the conservatory.',
    };
  }
  if (weather.temperature >= 32 || weather.aqi > 100) {
    return {
      headline: `${weather.temperature}°C Outside — Cool, Filtered Indoor Comfort`,
      guidance:
        'Our H13 HEPA-filtered Hanoi studios are set to a gentle 24°C. Enjoy shaded stretches at Thong Nhat Park before 9:00 AM and chilled lotus infusions all afternoon.',
    };
  }
  return {
    headline: `${weather.temperature}°C & Gentle Breeze — Ideal for Morning Yoga & Tai Chi at Thong Nhat Park at 8:30 AM`,
    guidance:
      'Comfortable humidity and fresh Hanoi morning air make today wonderful for gentle yoga and light walks at Thong Nhat Park followed by sunlit afternoon tea.',
  };
}

function getTodayDayKey(): DayKey {
  const map: DayKey[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return map[new Date().getDay()] || 'Mon';
}

export const WeatherCalendarSection: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<CityOption>(CITY_OPTIONS[0]);
  const [weather, setWeather] = useState<WeatherSnapshot>(FALLBACK_WEATHER);
  const [loadingWeather, setLoadingWeather] = useState<boolean>(false);

  const [activeDay, setActiveDay] = useState<DayKey>(getTodayDayKey);
  const [reservedIds, setReservedIds] = useState<string[]>(['mon-1']);
  const [lastReservedMessage, setLastReservedMessage] = useState<string | null>(null);

  const fetchWeatherForCity = async (city: CityOption, signal?: AbortSignal) => {
    setLoadingWeather(true);
    try {
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
      const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lon}&current=us_aqi`;

      const [weatherRes, aqiRes] = await Promise.all([
        fetch(weatherUrl, { signal }),
        fetch(aqiUrl, { signal }).catch(() => null),
      ]);

      if (!weatherRes.ok) throw new Error('Weather unavailable');
      const weatherJson = await weatherRes.json();
      const aqiJson = aqiRes && aqiRes.ok ? await aqiRes.json() : null;

      const current = weatherJson.current;
      if (current && typeof current.temperature_2m === 'number') {
        const nowLabel = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        });
        setWeather({
          temperature: Math.round(current.temperature_2m),
          humidity: Math.round(current.relative_humidity_2m ?? 62),
          windSpeed: Math.round(current.wind_speed_10m ?? 9),
          weatherCode: Number(current.weather_code ?? 1),
          aqi: Math.round(aqiJson?.current?.us_aqi ?? 36),
          updatedAt: `Live · ${nowLabel}`,
          source: 'live',
        });
      }
    } catch {
      // Graceful default fallback preserves calm concierge experience
      setWeather({
        ...FALLBACK_WEATHER,
        updatedAt: 'Concierge Forecast',
      });
    } finally {
      setLoadingWeather(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    fetchWeatherForCity(selectedCity, controller.signal);
    return () => controller.abort();
  }, [selectedCity]);

  const weatherMeta = useMemo(
    () => describeWeather(weather.weatherCode),
    [weather.weatherCode]
  );
  const advisory = useMemo(() => getWellnessAdvisory(weather), [weather]);
  const dayActivities = WEEKLY_SCHEDULE[activeDay];

  const handleToggleReserve = (id: string, title: string, time: string) => {
    setReservedIds((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        setLastReservedMessage(`Spot released for ${title} (${activeDay}, ${time}).`);
        return prev.filter((item) => item !== id);
      }
      setLastReservedMessage(
        `Spot reserved for ${title} on ${activeDay} at ${time}. Our host will greet you at the desk.`
      );
      return [...prev, id];
    });
  };

  return (
    <section
      id="calendar"
      className="py-20 lg:py-24 bg-[#EDE3D2]/65 border-y border-[#E2C799]/80"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm sm:text-base font-medium text-[#C58E2B] tracking-wide mb-3">
            Concierge Board
          </p>
          <h2
            className="font-serif font-medium text-[#583A21] leading-[1.12]"
            style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)' }}
          >
            Today’s Wellness Weather &amp; Club Calendar
          </h2>
        </div>

        {/* Side-by-Side Embossed Linen Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Card: Real-Time Weather & Wellness Advisory (5 cols) */}
          <div className="lg:col-span-5 rounded-3xl bg-[#FBF8F2] border border-[#E2C799] p-7 sm:p-9 flex flex-col justify-between shadow-[0_8px_28px_rgba(88,58,33,0.05)]">
            <div className="space-y-6">
              {/* Top City Selector & Refresh */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E2C799]/70">
                <div className="flex items-center gap-2 text-[#583A21]">
                  <MapPin className="w-5 h-5 text-[#C58E2B] shrink-0" />
                  <label htmlFor="club-city-select" className="sr-only">
                    Select Club Location
                  </label>
                  <select
                    id="club-city-select"
                    value={selectedCity.id}
                    onChange={(e) => {
                      const next = CITY_OPTIONS.find((c) => c.id === e.target.value);
                      if (next) setSelectedCity(next);
                    }}
                    className="bg-transparent font-serif text-2xl font-semibold text-[#583A21] pr-2 py-1 cursor-pointer focus:outline-none"
                  >
                    {CITY_OPTIONS.map((city) => (
                      <option key={city.id} value={city.id}>
                        {city.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => fetchWeatherForCity(selectedCity)}
                  disabled={loadingWeather}
                  aria-label="Refresh local weather"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#E2C799] bg-[#F6F1E7] hover:bg-[#EDE3D2] text-sm font-medium text-[#583A21] transition-colors"
                >
                  <RefreshCw
                    className={`w-4 h-4 text-[#C58E2B] ${loadingWeather ? 'animate-spin' : ''}`}
                  />
                  <span>{weather.updatedAt}</span>
                </button>
              </div>

              {/* Primary Temperature & Condition */}
              <div className="flex items-center justify-between gap-4 py-2">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-6xl sm:text-7xl font-medium text-[#583A21] tabular-nums leading-none">
                      {weather.temperature}°C
                    </span>
                  </div>
                  <p className="text-lg font-medium text-[#735237] mt-2">
                    {weatherMeta.label}
                  </p>
                </div>

                <div className="w-20 h-20 rounded-full bg-[#EDE3D2] border border-[#E2C799] flex items-center justify-center shrink-0">
                  {weatherMeta.kind === 'sun' && (
                    <Sun className="w-10 h-10 text-[#C58E2B]" />
                  )}
                  {weatherMeta.kind === 'cloud' && (
                    <Cloud className="w-10 h-10 text-[#C58E2B]" />
                  )}
                  {weatherMeta.kind === 'rain' && (
                    <CloudRain className="w-10 h-10 text-[#C58E2B]" />
                  )}
                </div>
              </div>

              {/* Environmental Metrics (Tabular Numerals, Clean Hairlines) */}
              <div className="grid grid-cols-3 gap-4 py-5 border-y border-[#E2C799]/70">
                <div>
                  <span className="flex items-center gap-1.5 text-sm text-[#735237] mb-1">
                    <Droplets className="w-4 h-4 text-[#C58E2B]" />
                    Humidity
                  </span>
                  <span className="text-xl font-semibold text-[#583A21] tabular-nums">
                    {weather.humidity}%
                  </span>
                </div>
                <div>
                  <span className="flex items-center gap-1.5 text-sm text-[#735237] mb-1">
                    <Wind className="w-4 h-4 text-[#C58E2B]" />
                    Breeze
                  </span>
                  <span className="text-xl font-semibold text-[#583A21] tabular-nums">
                    {weather.windSpeed} km/h
                  </span>
                </div>
                <div>
                  <span className="block text-sm text-[#735237] mb-1">Air Quality</span>
                  <span className="text-xl font-semibold text-[#583A21] tabular-nums">
                    AQI {weather.aqi}
                  </span>
                </div>
              </div>

              <p className="text-sm text-[#735237]">
                Air Status: <strong className="font-semibold text-[#583A21]">{describeAqi(weather.aqi)}</strong>
              </p>
            </div>

            {/* Tailored Club Wellness Advisory */}
            <div className="mt-6 rounded-2xl p-6 bg-[#EDE3D2]/85 border border-[#E2C799]">
              <p className="text-sm font-semibold text-[#C58E2B] mb-2">
                Silver Harmony Wellness Advisory
              </p>
              <p className="font-serif text-2xl font-medium text-[#583A21] leading-snug mb-2.5">
                “{advisory.headline}”
              </p>
              <p className="text-base text-[#735237] leading-relaxed">
                {advisory.guidance}
              </p>
            </div>
          </div>

          {/* Right Card: Interactive Activity Calendar (7 cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-[#FBF8F2] border border-[#E2C799] p-7 sm:p-9 flex flex-col justify-between shadow-[0_8px_28px_rgba(88,58,33,0.05)]">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-serif text-3xl font-medium text-[#583A21]">
                    Weekly Activity Calendar
                  </h3>
                  <p className="text-base text-[#735237]">
                    Select a day to reserve your place with one effortless tap.
                  </p>
                </div>
                <span className="text-sm font-medium text-[#735237] whitespace-nowrap tabular-nums">
                  {reservedIds.length} {reservedIds.length === 1 ? 'spot' : 'spots'} reserved
                </span>
              </div>

              {/* Day-of-the-week Interactive Pill Tabs */}
              <div
                role="tablist"
                aria-label="Days of the week"
                className="flex items-center gap-2 overflow-x-auto pb-2 mb-6"
              >
                {DAYS_OF_WEEK.map((day) => {
                  const isActive = day === activeDay;
                  return (
                    <button
                      key={day}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveDay(day)}
                      className={`px-4 sm:px-5 py-2.5 rounded-full text-base font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[44px] ${
                        isActive
                          ? 'bg-[#583A21] text-[#F6F1E7] shadow-xs'
                          : 'bg-[#F6F1E7] text-[#583A21] border border-[#E2C799] hover:bg-[#EDE3D2]'
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>

              {/* Activity Schedule Rows */}
              <div className="divide-y divide-[#E2C799]/75 border-t border-[#E2C799]/75">
                {dayActivities.map((item) => {
                  const isReserved = reservedIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                        <span className="text-base font-semibold text-[#C58E2B] tabular-nums whitespace-nowrap w-24 shrink-0">
                          {item.time}
                        </span>
                        <div>
                          <h4 className="font-serif text-2xl font-medium text-[#583A21] leading-snug">
                            {item.title}
                          </h4>
                          <p className="text-sm sm:text-base text-[#735237] mt-1">
                            <span>{item.location}</span>
                            <span className="mx-2" aria-hidden="true">·</span>
                            <span>{item.host}</span>
                            <span className="mx-2" aria-hidden="true">·</span>
                            <span className="font-medium text-[#583A21]">
                              {item.effort}
                            </span>
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleToggleReserve(item.id, item.title, item.time)}
                        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-base font-semibold whitespace-nowrap shrink-0 min-h-[46px] transition-colors ${
                          isReserved
                            ? 'bg-[#EDE3D2] text-[#583A21] border border-[#C58E2B]'
                            : 'bg-[#C58E2B] hover:bg-[#B07B1E] text-[#F6F1E7]'
                        }`}
                      >
                        {isReserved && <Check className="w-4 h-4 text-[#C58E2B]" />}
                        <span>{isReserved ? 'Reserved' : 'Reserve Spot'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Confirmation Status */}
            <div
              aria-live="polite"
              className="mt-6 pt-5 border-t border-[#E2C799]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-base"
            >
              <span className="text-[#583A21] font-medium">
                {lastReservedMessage ||
                  'All sessions welcome beginners and include complimentary herbal tea.'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
