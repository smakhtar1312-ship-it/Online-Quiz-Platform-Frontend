import { useEffect, useState } from "react";
import axios from "axios";

function ViewAttempts() {
  const [attempts, setAttempts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/attempts")
      .then((res) => {
        setAttempts(res.data);
      });
  }, []);

  return (
    <div>
      <h2>Quiz Attempts</h2>

      {attempts.map((attempt) => (
        <div key={attempt.id}>
          <p>Student: {attempt.user?.name}</p>
          <p>Quiz: {attempt.quiz?.title}</p>
          <p>Score: {attempt.score}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default ViewAttempts;