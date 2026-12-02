import { useLanguage, formatClubTime, type MessageKey } from '../i18n';
import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { DAYS_OF_WEEK, getClubDay, type DayKey, WEEKLY_SCHEDULE } from '../data/clubData';

const cities = [
  { id: 'hanoi', label: 'Hanoi', lat: 21.0285, lon: 105.8542 },
  { id: 'hcmc', label: 'Ho Chi Minh City', lat: 10.7769, lon: 106.7009 },
  { id: 'danang', label: 'Da Nang', lat: 16.0544, lon: 108.2022 },
] as const;

const weatherRefreshMinutes = 5;
const weatherRefreshMs = weatherRefreshMinutes * 60 * 1000;

type City = (typeof cities)[number];

interface Weather {
  temperature: number;
  humidity: number | null;
  windSpeed: number | null;
  code: number | null;
  aqi: number | null;
  dataTime: number;
}

interface WeatherState {
  cityId: City['id'];
  phase: 'loading' | 'ready' | 'error';
  snapshot: Weather | null;
}

function describeWeather(code: number | null) {
  if (code === null) return 'Conditions unavailable';
  if (code === 0) return 'Clear';
  if (code <= 3) return 'Partly cloudy or overcast';
  if (code === 45 || code === 48) return 'Fog';
  if (code >= 95) return 'Thunderstorms';
  if (code >= 51) return 'Precipitation';
  return 'Conditions unavailable';
}

function readNumber(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value) ? Math.round(value) : null;
}

export function WeatherCalendarSection({ requestedDay }: { requestedDay: { day: DayKey } | null }) {
  const { language, t } = useLanguage();
  const [city, setCity] = useState<City>(cities[0]);
  const [weatherState, setWeatherState] = useState<WeatherState>({ cityId: cities[0].id, phase: 'loading', snapshot: null });
  const [request, setRequest] = useState(0);
  const [activeDay, setActiveDay] = useState<DayKey>(() => requestedDay?.day ?? getClubDay());
  const [saved, setSaved] = useState<string[]>([]);
  const [status, setStatus] = useState<{ removed: boolean; title: MessageKey } | null>(null);

  useEffect(() => {
    if (requestedDay) setActiveDay(requestedDay.day);
  }, [requestedDay]);

  const activeWeather = weatherState.cityId === city.id ? weatherState : null;
  const weather = activeWeather?.snapshot ?? null;
  const phase = activeWeather?.phase ?? 'loading';
  const weatherMessage = phase === 'loading'
    ? t(weather ? 'Refreshing weather…' : 'Loading weather…')
    : phase === 'error'
      ? t(weather ? 'Refresh unavailable. Showing the last available conditions.' : 'Current conditions are unavailable. Try refreshing, or contact the club before heading out.')
      : '';

  useEffect(() => {
    let activeRequest: AbortController | null = null;
    let timer: number | undefined;
    let lastRequestedAt = 0;
    const coordinates = `latitude=${city.lat}&longitude=${city.lon}`;

    async function fetchWeather() {
      if (activeRequest) return;

      const controller = new AbortController();
      activeRequest = controller;
      lastRequestedAt = Date.now();
      const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(12_000)]);
      const options = { signal, cache: 'no-cache' as const };
      setWeatherState((previous) => ({
        cityId: city.id,
        phase: 'loading',
        snapshot: previous.cityId === city.id ? previous.snapshot : null,
      }));

      try {
        const [forecast, air] = await Promise.all([
          fetch(`https://api.open-meteo.com/v1/forecast?${coordinates}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timeformat=unixtime`, options)
            .then((response) => response.ok ? response.json() : null),
          fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${coordinates}&current=us_aqi`, options)
            .then((response) => response.ok ? response.json() : null)
            .catch(() => null),
        ]);
        if (controller.signal.aborted) return;
        const current = forecast?.current;
        const temperature = readNumber(current?.temperature_2m);
        const dataTime = readNumber(current?.time);
        if (temperature === null || dataTime === null) throw new Error('Current weather unavailable');

        setWeatherState({
          cityId: city.id,
          phase: 'ready',
          snapshot: {
            temperature,
            humidity: readNumber(current?.relative_humidity_2m),
            windSpeed: readNumber(current?.wind_speed_10m),
            code: readNumber(current?.weather_code),
            aqi: readNumber(air?.current?.us_aqi),
            dataTime: dataTime * 1000,
          },
        });
      } catch {
        if (!controller.signal.aborted) {
          setWeatherState((previous) => ({ ...previous, phase: 'error' }));
        }
      } finally {
        activeRequest = null;
      }
    }

    function scheduleRefresh() {
      window.clearTimeout(timer);
      if (document.hidden) return;

      if (!lastRequestedAt || Date.now() - lastRequestedAt >= weatherRefreshMs) {
        void fetchWeather();
      }

      const remaining = weatherRefreshMs - (Date.now() - lastRequestedAt);
      timer = window.setTimeout(scheduleRefresh, Math.max(1000, remaining));
    }

    scheduleRefresh();
    document.addEventListener('visibilitychange', scheduleRefresh);

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', scheduleRefresh);
      activeRequest?.abort();
    };
  }, [city, request]);

  function toggleSession(id: string, title: MessageKey) {
    const selected = saved.includes(id);
    setSaved((current) => selected ? current.filter((item) => item !== id) : [...current, id]);
    setStatus({ removed: selected, title });
  }

  return (
    <section id="calendar" className="section-space border-y border-rule bg-white-paper" aria-labelledby="calendar-title">
      <div className="site-container calendar-layout">
        <div>
          <h2 id="calendar-title" className="section-title">{t("The weekly schedule")}</h2>
          <p className="section-intro">{t('Organized activities run Monday to Saturday. Save a session to plan your visit and call the club to confirm availability.')}</p>
          <div role="group" aria-label={t("Day of the week")} className="flex flex-wrap gap-2 border-b border-rule pb-4">
            {DAYS_OF_WEEK.map((day) => (
              <button key={day} type="button" aria-pressed={activeDay === day} onClick={() => setActiveDay(day)} className="rounded min-h-11 min-w-11 px-3 border border-rule font-semibold hover:bg-linen aria-pressed:bg-ink aria-pressed:text-paper">
                {t(day)}
              </button>
            ))}
          </div>
          {activeDay === 'Sun' ? (
            <div className="border-b border-rule py-5">
              <h3 className="text-xl font-bold">{t('Sunday self-service')}</h3>
              <p className="text-muted mt-2">{t('Members can choose their own activities and spend time together. One staff member is on duty at the club.')}</p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-rule border-b border-rule">
                {WEEKLY_SCHEDULE[activeDay].map((session) => (
                  <li key={session.id} className="session-row">
                    <span className="font-semibold text-brick tabular-nums">{formatClubTime(session.time, language)}</span>
                    <div>
                      <h3 className="text-lg font-bold leading-tight">{t(session.title)}</h3>
                      <p className="text-muted text-base mt-1">{t(session.location)} · {t(session.host)} · {t(session.effort)}</p>
                    </div>
                    <button type="button" aria-pressed={saved.includes(session.id)} aria-label={t(saved.includes(session.id) ? "Remove saved session: {title}" : "Save session: {title}", { title: t(session.title) })} onClick={() => toggleSession(session.id, session.title)} className="text-link">
                      {t(saved.includes(session.id) ? 'Saved' : 'Save')}
                    </button>
                  </li>
                ))}
              </ul>
              <p role="status" className="text-base text-muted mt-4">{status
                ? t(status.removed ? 'Removed {title} from your visit plan.' : 'Added {title} to your visit plan. Call the club to confirm your place.', { title: t(status.title) })
                : t('Saved activities stay in this page until you leave it.')}</p>
            </>
          )}
        </div>

        <aside className="weather-note" aria-labelledby="weather-title">
          <h3 id="weather-title" className="text-2xl font-bold leading-tight">{t("Weather for your visit")}</h3>
          <div className="flex items-end gap-2 mt-4">
            <label className="grid gap-1 min-w-0 flex-1 text-base font-semibold">
              {t("Location")}
              <select value={city.id} onChange={(event) => {
                const next = cities.find((option) => option.id === event.target.value);
                if (next) setCity(next);
              }} className="min-w-0 w-full min-h-11 rounded border border-rule bg-white-paper px-2">
                {cities.map(({ id, label }) => <option key={id} value={id}>{t(label)}</option>)}
              </select>
            </label>
            <button type="button" disabled={phase === 'loading'} onClick={() => setRequest((current) => current + 1)} className="dialog-close bg-white-paper disabled:opacity-50" aria-label={t("Refresh weather")}>
              <RefreshCw size={18} aria-hidden="true" />
            </button>
          </div>
          <p role="status" className={weatherMessage ? 'mt-4 text-base' : 'sr-only'}>{weatherMessage}</p>
          <div className="mt-5">
            {weather && (
              <>
                <p className="text-4xl font-bold tabular-nums">{weather.temperature}°C</p>
                <p>{t(describeWeather(weather.code))}</p>
                <dl className="weather-metrics">
                  <div><dt>{t("Humidity")}</dt><dd>{weather.humidity === null ? t('Unavailable') : `${weather.humidity}%`}</dd></div>
                  <div><dt>{t("Wind")}</dt><dd>{weather.windSpeed === null ? t('Unavailable') : `${weather.windSpeed} km/h`}</dd></div>
                  <div><dt>{t("Air quality (US AQI)")}</dt><dd>{weather.aqi ?? t('Unavailable')}</dd></div>
                </dl>
                <p className="text-sm text-muted">{t('Conditions at {time} local time', { time: new Intl.DateTimeFormat(language, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh' }).format(weather.dataTime) })} · <a href="https://open-meteo.com/" className="underline">Open-Meteo</a></p>
                <p className="mt-3 text-base">{t("If the weather changes, ask whether outdoor activities will move indoors.")}</p>
              </>
            )}
          </div>
          <p className="mt-4 text-sm text-muted">{t('Checks for updates every {minutes} minutes while this tab is visible.', { minutes: weatherRefreshMinutes })}</p>
        </aside>
      </div>
    </section>
  );
}
