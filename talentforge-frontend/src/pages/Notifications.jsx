import { useEffect, useState } from "react";

function Notifications() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("announcements");

    if (saved) {
      setAnnouncements(JSON.parse(saved));
    }
  }, []);

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "90vh",
        background: "#f5f7fb",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>Notifications</h1>

      <p style={{ marginTop: "10px", color: "#555" }}>
        Latest placement updates and notifications.
      </p>

      {announcements.length === 0 ? (
        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "25px",
            borderRadius: "12px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            maxWidth: "600px",
          }}
        >
          <h2>📢 No Notifications</h2>
          <p>No new placement updates available.</p>
        </div>
      ) : (
        <div style={{ marginTop: "30px" }}>
          {announcements.map((announcement, index) => (
            <div
              key={index}
              style={{
                background: "white",
                padding: "25px",
                marginBottom: "20px",
                maxWidth: "600px",
                borderRadius: "12px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              }}
            >
              <h2>📢 Placement Update</h2>

              <p style={{ fontSize: "17px" }}>
                {announcement.message}
              </p>

              <p
                style={{
                  color: "#777",
                  fontSize: "14px",
                }}
              >
                Published on: {announcement.date}
              </p>

              <p
                style={{
                  color: "green",
                  fontWeight: "bold",
                }}
              >
                New Update ✅
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Notifications;