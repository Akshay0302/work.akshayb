"use client";

import { useEffect, useState } from "react";
import Clock from "./Clock";
import { Sun, Moon, Cloud, CloudSun, CloudRain, CloudSnow, CloudStorm, CloudFog } from "./Icons";

type Place = { key: "california" | "dubai"; label: string; lat: number; lon: number };
type Weather = { temp: number; code: number; day: boolean };

const places: Place[] = [
  { key: "california", label: "California", lat: 37.53, lon: -122.04 }, // Newark, CA
  { key: "dubai", label: "Dubai", lat: 25.2, lon: 55.27 },
];

// WMO weather codes -> label + icon (clear shows a moon at night).
function describe(code: number, day: boolean): { text: string; Icon: () => React.JSX.Element } {
  if (code === 0) return day ? { text: "Clear", Icon: Sun } : { text: "Clear night", Icon: Moon };
  if (code <= 2) return { text: "Partly cloudy", Icon: CloudSun };
  if (code === 3) return { text: "Cloudy", Icon: Cloud };
  if (code === 45 || code === 48) return { text: "Fog", Icon: CloudFog };
  if (code >= 51 && code <= 67) return { text: "Rain", Icon: CloudRain };
  if (code >= 71 && code <= 77) return { text: "Snow", Icon: CloudSnow };
  if (code >= 80 && code <= 82) return { text: "Showers", Icon: CloudRain };
  if (code === 85 || code === 86) return { text: "Snow showers", Icon: CloudSnow };
  if (code >= 95) return { text: "Thunderstorm", Icon: CloudStorm };
  return { text: "Cloudy", Icon: Cloud };
}

const CACHE = "weather-v1";

// Top-left: live time and weather for California and Dubai, always shown together.
export default function HeaderClock() {
  const [weather, setWeather] = useState<Record<string, Weather> | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const cached = sessionStorage.getItem(CACHE);
        if (cached) {
          const { at, data } = JSON.parse(cached);
          if (Date.now() - at < 15 * 60 * 1000) return void setWeather(data);
        }
      } catch {}
      try {
        // Only the two cities' coordinates are sent. No personal data.
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${places.map((p) => p.lat).join(",")}&longitude=${places.map((p) => p.lon).join(",")}&current=temperature_2m,weather_code,is_day&timezone=auto`;
        const res = await fetch(url);
        const json = await res.json();
        const arr = Array.isArray(json) ? json : [json];
        const data: Record<string, Weather> = {};
        places.forEach((p, i) => {
          const c = arr[i]?.current;
          if (c) data[p.key] = { temp: Math.round(c.temperature_2m), code: c.weather_code, day: c.is_day === 1 };
        });
        if (!cancelled) {
          setWeather(data);
          try { sessionStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), data })); } catch {}
        }
      } catch {
        /* weather is optional; times still show */
      }
    };
    load();
    const id = setInterval(load, 15 * 60 * 1000);
    return () => { cancelled = true; clearInterval(id); };
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] text-muted" aria-label="Local time and weather in California and Dubai">
      {places.map((p, i) => {
        const w = weather?.[p.key];
        const d = w ? describe(w.code, w.day) : null;
        return (
          <div key={p.key} className="flex items-center gap-2.5">
            {i > 0 && <span aria-hidden className="mr-2.5 hidden h-4 w-px bg-line sm:block" />}
            {d && <span title={d.text}><d.Icon /></span>}
            <span>
              {p.label}, <Clock zone={p.key} />
              {w && <span className="mono"> · {w.temp}°C</span>}
            </span>
          </div>
        );
      })}
    </div>
  );
}
