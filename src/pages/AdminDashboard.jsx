import "./AdminDashboard.css";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="admin-dashboard">

      <h1 className="admin-title">
        Admin Dashboard
      </h1>

      <div className="admin-cards">

        <div className="admin-card">
          <h3>Create Quiz</h3>
          <p>Create new quizzes.</p>

          <button
            onClick={() => navigate("/create-quiz")}
          >
            Open
          </button>
        </div>

        <div className="admin-card">
          <h3>Add Questions</h3>
          <p>Add questions to quizzes.</p>

          <button
            onClick={() => navigate("/add-question")}
          >
            Open
          </button>
        </div>

        <div className="admin-card">
          <h3>View Quizzes</h3>
          <p>Manage all quizzes.</p>

          <button onClick={() => navigate("/quiz-management")}>
    Manage Quizzes
</button>
        </div>

        <div className="admin-card">
          <h3>View Students</h3>
          <p>See registered students.</p>

          <button
            onClick={() => navigate("/students")}
          >
            Open
          </button>
        </div>

        <div className="admin-card">
          <h3>View Attempts</h3>
          <p>Track quiz attempts.</p>

          <button
            onClick={() => navigate("/attempts")}
          >
            Open
          </button>
        </div>

        <div className="admin-card">
          <h3>Logout</h3>
          <p>Exit admin account.</p>

          <button onClick={logout}>
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;