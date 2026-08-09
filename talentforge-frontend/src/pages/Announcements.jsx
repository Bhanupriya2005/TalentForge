import { useState } from "react";

function Announcements() {
  const [message, setMessage] = useState("");

  const [announcements, setAnnouncements] = useState(() => {
    const saved = localStorage.getItem("announcements");
    return saved ? JSON.parse(saved) : [];
  });

  const handlePublish = (e) => {
    e.preventDefault();

    const newAnnouncement = {
      message,
      date: new Date().toLocaleDateString(),
    };

    const updated = [...announcements, newAnnouncement];

    setAnnouncements(updated);
    localStorage.setItem("announcements", JSON.stringify(updated));

    setMessage("");

    alert("Announcement published successfully!");
  };

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "90vh",
        background: "#f5f7fb",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>Announcements</h1>

      <p style={{ color: "#555" }}>
        Publish placement announcements and updates.
      </p>

      <div
        style={{
          marginTop: "30px",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
          maxWidth: "600px",
        }}
      >
        <h2>📢 Publish Announcement</h2>

        <form onSubmit={handlePublish}>
          <textarea
            placeholder="Enter announcement..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            style={{
              width: "100%",
              height: "120px",
              padding: "12px",
              marginBottom: "15px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              fontSize: "15px",
              boxSizing: "border-box",
              resize: "none",
            }}
          />

          <button type="submit" style={buttonStyle}>
            Publish Announcement
          </button>
        </form>
      </div>

      {announcements.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h2>Published Announcements</h2>

          {announcements.map((announcement, index) => (
            <div key={index} style={cardStyle}>
              <h3>📢 Placement Update</h3>

              <p>{announcement.message}</p>

              <small>
                Published on: {announcement.date}
              </small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const buttonStyle = {
  width: "100%",
  padding: "12px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "bold",
};

const cardStyle = {
  background: "white",
  padding: "20px",
  marginTop: "15px",
  maxWidth: "600px",
  borderRadius: "12px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
};

export default Announcements;