import { useState } from "react";
import { useNavigate } from "react-router-dom";

function PostJob() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");

  const navigate = useNavigate();

  const handlePostJob = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/api/jobs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          description: description,
          location: location,
        }),
      });

      if (!response.ok) {
        throw new Error("Job posting failed");
      }

      alert("Job posted successfully!");

      setTitle("");
      setDescription("");
      setLocation("");

      navigate("/company-dashboard");

    } catch (error) {
      console.error(error);
      alert("Unable to post job");
    }
  };

  return (
    <div
      style={{
        minHeight: "90vh",
        background: "#f5f7fb",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "500px",
          margin: "30px auto",
          background: "white",
          padding: "35px",
          borderRadius: "12px",
          boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#2563eb",
            marginBottom: "25px",
          }}
        >
          Post a Job
        </h1>

        <form onSubmit={handlePostJob}>
          <input
            type="text"
            placeholder="Job Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={inputStyle}
          />

          <textarea
            placeholder="Job Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            style={{
              ...inputStyle,
              height: "120px",
              resize: "none",
            }}
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            Post Job
          </button>
        </form>

        <button
          onClick={() => navigate("/company-dashboard")}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "12px",
            background: "#555",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          ← Back to Dashboard
        </button>
      </div>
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

export default PostJob;