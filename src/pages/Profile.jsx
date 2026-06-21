import "./Profile.css";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const userName = localStorage.getItem("userName");
  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  return (
    <div className="profile-page">
      <div className="profile-card">

        <div className="profile-avatar">
          {userName?.charAt(0).toUpperCase()}
        </div>

        <h1>My Profile</h1>

        <div className="profile-info">
          <h2>{userName}</h2>

          <p>
            <strong>User ID:</strong> {userId}
          </p>

          <p>
            <strong>Role:</strong> {role}
          </p>

          <p>
            <strong>Status:</strong> Active
          </p>
        </div>

        <button
          className="back-btn"
          onClick={() => navigate("/student")}
        >
          Back to Dashboard
        </button>

      </div>
    </div>
  );
}

export default Profile;