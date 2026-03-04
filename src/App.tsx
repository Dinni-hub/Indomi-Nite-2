import { useState } from "react";

export default function App() {
  const [result, setResult] = useState("");

  async function getLocation() {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;

      const response = await fetch("/api/get-address", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          lat: latitude,
          lng: longitude
        })
      });

      const data = await response.json();
      setResult(data.text);
    });
  }

  return (
    <div style={{ padding: 40, fontFamily: "sans-serif" }}>
      <h1>Indomi Nite 🍜</h1>
      <button onClick={getLocation}>
        Cari Lokasi Saya
      </button>
      <p>{result}</p>
    </div>
  );
}