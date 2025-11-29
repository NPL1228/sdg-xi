import { NextResponse } from 'next/server';

export async function GET() {
  // In a real application, you would fetch this data from an external API.
  const data = {
    "status": "OK",
    "results": [
      {
        "current_traffic": { "level": "normal" },
        "congestion": { "value": 0.2 },
        "location": { "lat": 34.0522, "lng": -118.2437 }
      }
    ]
  };

  return NextResponse.json(data);
}
