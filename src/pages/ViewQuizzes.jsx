import "./ViewQuizzes.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ViewQuizzes() {
  const [quizzes, setQuizzes] = useState([]);
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/quizzes")
      .then((res) => {
        setQuizzes(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  const attemptQuiz = (quizId) => {
    localStorage.setItem("quizId", quizId);
    navigate("/attempt-quiz");
  };

  const deleteQuiz = async (quizId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this quiz?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:8080/api/quizzes/${quizId}`
      );

      setQuizzes(
        quizzes.filter((quiz) => quiz.id !== quizId)
      );

      alert("Quiz Deleted Successfully");
    } catch (error) {
      console.log(error);
      alert("Error deleting quiz");
    }
  };

  return (
    <div className="quiz-page">
      <h1 className="quiz-title">
        Available Quizzes
      </h1>

      <div className="quiz-container">
        {quizzes.map((quiz) => (
          <div className="quiz-card" key={quiz.id}>
            <h2>{quiz.title}</h2>

            <p>{quiz.description}</p>

            <h3>Total Marks: {quiz.totalMarks}</h3>

            {role === "STUDENT" && (
              <button
                onClick={() => attemptQuiz(quiz.id)}
              >
                Attempt Quiz
              </button>
            )}

            {role === "ADMIN" && (
              <button
                onClick={() => deleteQuiz(quiz.id)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  marginTop: "10px",
                }}
              >
                Delete Quiz
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewQuizzes;