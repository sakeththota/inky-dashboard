import { ImageResponse } from "next/og";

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
  const mapped = weatherMap[currentCode] || { icon: "❓", description: "Unknown" };

  const forecast = [
    { description: mapped.description, icon: mapped.icon, high: todayHigh, low: todayLow },
  ];

  const temperature_unit = "°F"; // API defaults to Celsius, append &temperature_unit=fahrenheit if you want F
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
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          background: "#fafafa",
          width: "100%",
          height: "100%",
          padding: "40px",
          fontFamily: "monospace",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            border: "2px solid #000",
            borderRadius: "12px",
            padding: "16px",
            height: "180px",
            width: "100%",
          }}
        >
          {/* Left side */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              height: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span style={{ fontSize: "24px" }}>{forecast[0].icon}</span>
              <p style={{ fontSize: "16px", margin: 0 }}>
                {forecast[0].description}
              </p>
            </div>
            <p style={{ fontSize: "56px", margin: 0 }}>
              {current_temperature}
              {temperature_unit}
            </p>
            <p style={{ fontSize: "12px", margin: 0 }}>
              {forecast[0].high}
              {temperature_unit}/{forecast[0].low}
              {temperature_unit}
            </p>
          </div>

          {/* Right side */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "flex-end",
              height: "100%",
              textAlign: "right",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
              }}
            >
              <p style={{ fontSize: "20px", margin: 0 }}>
                {last_refresh_time}
              </p>
              <p style={{ fontSize: "12px", margin: 0 }}>{current_date}</p>
            </div>
            <p style={{ fontSize: "12px", margin: 0 }}>Chicago, IL</p>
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

