import { useState, useEffect } from "react";

function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  // Get the task counts from the backend
  useEffect(() => {
    fetch("http://localhost:8080/api/tasks/stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(() => console.log("Server error"));
  }, []);

  const cardStyle = {
    border: "1px solid gray",
    borderRadius: "8px",
    padding: "20px",
    minWidth: "140px",
    textAlign: "center",
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <div style={{ display: "flex", gap: "16px" }}>
        <div style={cardStyle}>
          <h3>Total</h3>
          <p>{stats.total}</p>
        </div>
        <div style={cardStyle}>
          <h3>Pending</h3>
          <p>{stats.pending}</p>
        </div>
        <div style={cardStyle}>
          <h3>In Progress</h3>
          <p>{stats.inProgress}</p>
        </div>
        <div style={cardStyle}>
          <h3>Completed</h3>
          <p>{stats.completed}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;