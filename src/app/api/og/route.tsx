import { ImageResponse } from "next/og";
import Image from 'next/image'
export const runtime = "edge";

export async function GET() {
  const latitude = 41.8781;
  const longitude = -87.6298;

  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto`
  );
  const data = await res.json();

  const weatherMap: Record<number, { icon: string; description: string }> = {
    0: { icon: "☀️", description: "Clear sky" },
    1: { icon: "🌤️", description: "Mainly clear" },
    2: { icon: "⛅", description: "Partly cloudy" },
    3: { icon: "☁️", description: "Overcast" },
    45: { icon: "🌫️", description: "Fog" },
    48: { icon: "🌫️", description: "Depositing rime fog" },
    51: { icon: "🌦️", description: "Light drizzle" },
    61: { icon: "🌧️", description: "Rain" },
    71: { icon: "🌨️", description: "Snow" },
    95: { icon: "⛈️", description: "Thunderstorm" },
  };

  const current_temperature = Math.round(data.current.temperature_2m);
  const todayHigh = Math.round(data.daily.temperature_2m_max[0]);
  const todayLow = Math.round(data.daily.temperature_2m_min[0]);
  const currentCode = data.current.weather_code;
  const mapped =
    weatherMap[currentCode] || { icon: "❓", description: "Unknown" };

  const forecast = [
    {
      description: mapped.description,
      icon: mapped.icon,
      high: todayHigh,
      low: todayLow,
    },
  ];

  const temperature_unit = "°F";
  const last_refresh_time = new Date().toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  const current_date = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  return new ImageResponse(
    (
      <div tw="flex flex-col bg-[#fafafa] w-full h-full p-4 font-mono relative text-white">
        <img tw="absolute rounded-xl top-4 left-4" src="http://localhost:3000/wwnight.png" width={360} height={120} />
        <div
          tw="flex flex-row justify-between items-center rounded-xl p-2 absolute top-4 left-4"
          style={{
            width: '360px',
            height: '120px',
          }}
        >
          {/* Left side */}
          <div tw="flex flex-col justify-around h-full">
            <div tw="flex flex-row items-center">
              <span tw="text-xl mr-2">{forecast[0].icon}</span>
              <p tw="text-base m-0">{forecast[0].description}</p>
            </div>
            <p tw="text-4xl m-0">
              {current_temperature}
              {temperature_unit}
            </p>
            <p tw="text-xs m-0">
              {forecast[0].high}
              {temperature_unit}/{forecast[0].low}
              {temperature_unit}
            </p>
          </div>

          {/* Right side */}
          <div tw="flex flex-col justify-between items-end h-full text-right">
            <div tw="flex flex-col items-end">
              <p tw="text-base m-0">{last_refresh_time}</p>
              <p tw="text-xs m-0">{current_date}</p>
            </div>
            <p tw="text-xs m-0">Chicago, IL</p>
          </div>
        </div>
      </div>
    ),
    {
      width: 800,
      height: 480,
    }
  );
}

