import "./MyResults.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyResults() {
  const [attempts, setAttempts] = useState([]);
  const navigate = useNavigate();

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/attempts")
      .then((res) => {
        const data = res.data.filter(
          (attempt) => attempt.user.id === Number(userId)
        );

        setAttempts(data);
      })
      .catch((err) => {
        console.log(err);
        alert("Failed to load results.");
      });
  }, [userId]);

  return (
    <div className="results-page">
      <h1 className="results-title">
        My Results
      </h1>

      {attempts.length === 0 ? (
        <div className="no-results">
          <h2>No quiz attempts found.</h2>

          <button
            onClick={() => navigate("/student")}
          >
            Back to Dashboard
          </button>
        </div>
      ) : (
        <div className="results-container">
          {attempts.map((attempt) => (
            <div
              className="result-card"
              key={attempt.id}
            >
              <h2>{attempt.quiz.title}</h2>

              <p>
                Quiz ID: {attempt.quiz.id}
              </p>

              <h3>
                Score: {attempt.score}
              </h3>

              <div className="score-badge">
                Completed
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="back-button">
        <button
          onClick={() => navigate("/student")}
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default MyResults;