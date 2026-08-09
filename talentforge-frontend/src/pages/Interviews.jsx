import { useState } from "react";

function Interviews() {
  const [student, setStudent] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [interviews, setInterviews] = useState(() => {
    const saved = localStorage.getItem("interviews");
    return saved ? JSON.parse(saved) : [];
  });

  const handleSchedule = (e) => {
    e.preventDefault();

    const newInterview = {
      student,
      date,
      time,
    };

    const updated = [...interviews, newInterview];

    setInterviews(updated);
    localStorage.setItem("interviews", JSON.stringify(updated));

    setStudent("");
    setDate("");
    setTime("");

    alert("Interview scheduled successfully!");
  };

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "90vh",
        background: "#f5f7fb",
      }}
    >
      <h1 style={{ color: "#2563eb" }}>Interviews</h1>

      <p style={{ color: "#555" }}>
        Manage and schedule student interviews.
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
        <h2>📅 Schedule Interview</h2>

        <form onSubmit={handleSchedule}>
          <input
            type="text"
            placeholder="Student Name"
            value={student}
            onChange={(e) => setStudent(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            Schedule Interview
          </button>
        </form>
      </div>

      {interviews.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h2>Scheduled Interviews</h2>

          {interviews.map((interview, index) => (
            <div key={index} style={cardStyle}>
              <h3>👨‍🎓 {interview.student}</h3>
              <p>
                <b>Date:</b> {interview.date}
              </p>
              <p>
                <b>Time:</b> {interview.time}
              </p>
              <p style={{ color: "green", fontWeight: "bold" }}>
                Scheduled ✅
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "15px",
  boxSizing: "border-box",
};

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

export default Interviews;