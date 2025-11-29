import { NextResponse } from 'next/server';

export async function GET() {
  // In a real application, you would fetch this data from an external API.
  const data = {
    "coord": { "lon": 10.99, "lat": 44.34 },
    "list": [
      {
        "main": { "aqi": 1 },
        "components": { "co": 201.94, "no": 0.02, "no2": 0.07, "o3": 75.84, "so2": 0.04, "pm2_5": 0.5, "pm10": 0.54, "nh3": 0.02 },
        "dt": 1605182400
      }
    ]
  };

  return NextResponse.json(data);
}
