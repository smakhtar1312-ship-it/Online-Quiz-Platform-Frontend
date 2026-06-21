import "./StudentDashboard.css";
import { useNavigate } from "react-router-dom";

function StudentDashboard() {
  const navigate = useNavigate();

  const userName = localStorage.getItem("userName");

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="dashboard">

      <h1 className="dashboard-title">
        Student Dashboard
      </h1>

      <h2 className="welcome-text">
        Welcome, {userName}
      </h2>

      <div className="cards">

        <div className="card">
          <h3>Available Quizzes</h3>
          <p>View and attempt quizzes.</p>

          <button
            onClick={() => navigate("/quizzes")}
          >
            Open
          </button>
        </div>

        <div className="card">
          <h3>My Results</h3>
          <p>Check your previous scores.</p>

          <button
            onClick={() => navigate("/results")}
          >
            Open
          </button>
        </div>

        <div className="card">
          <h3>My Profile</h3>
          <p>View your profile details.</p>

          <button
            onClick={() => navigate("/profile")}
          >
            Open
          </button>
        </div>

        <div className="card">
          <h3>Logout</h3>
          <p>Exit your account securely.</p>

          <button onClick={logout}>
            Logout
          </button>
        </div>

      </div>

    </div>
  );
}

export default StudentDashboard;