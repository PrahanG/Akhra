import React, { useState } from "react";

const SOSButton = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSOS = () => {
    if (!navigator.geolocation) {
      setMessage("❌ Geolocation not supported by your browser");
      return;
    }

    setLoading(true);
    setMessage("");

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          const res = await fetch("http://localhost:5000/sos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              user: "React User",
              lat: latitude,
              lng: longitude,
            }),
          });

          const data = await res.json();
          setMessage("✅ SOS sent successfully!");
        } catch (err) {
          console.error(err);
          setMessage("❌ Failed to send SOS");
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        console.error(err);
        setMessage("❌ Unable to get location");
        setLoading(false);
      }
    );
  };

  return (
    <div className="flex flex-col items-center space-y-3 p-6">
      <button
        onClick={handleSOS}
        disabled={loading}
        className={`px-6 py-3 rounded-2xl font-bold text-white 
          ${loading ? "bg-gray-400" : "bg-red-600 hover:bg-red-700"}
          shadow-lg transition`}
      >
        {loading ? "Sending..." : "🚨 Send SOS"}
      </button>

      {message && (
        <p
          className={`text-sm font-medium ${
            message.startsWith("✅")
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default SOSButton;
