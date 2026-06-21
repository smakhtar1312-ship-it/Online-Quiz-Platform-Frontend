import "./AttemptQuiz.css";
import { useEffect, useState, useCallback } from "react";
import axios from "axios";

function AttemptQuiz() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const [timeLeft, setTimeLeft] = useState(300);
  const [submitted, setSubmitted] = useState(false);

  const quizId = localStorage.getItem("quizId");
  const userId = localStorage.getItem("userId");

  // Load Questions
  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/questions/quiz/${quizId}`)
      .then((res) => {
        setQuestions(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [quizId]);

  // Handle Answers
  const handleAnswerChange = (questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  // Submit Quiz
  const submitQuiz = useCallback(async () => {
    if (submitted) return;

    setSubmitted(true);

    let totalScore = 0;

    questions.forEach((q) => {
      if (answers[q.id] === q.correctAnswer) {
        totalScore += q.marks;
      }
    });

    setScore(totalScore);

    try {
      await axios.post(
        "http://localhost:8080/api/attempts",
        {
          score: totalScore,
          user: {
            id: userId,
          },
          quiz: {
            id: quizId,
          },
        }
      );

      alert("Quiz Submitted Successfully!");
    } catch (err) {
      console.log(err);
      alert("Error Saving Quiz Attempt");
    }
  }, [submitted, questions, answers, userId, quizId]);

  // Timer
  useEffect(() => {
    if (submitted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);

          alert("Time is over. Quiz submitted automatically.");

          submitQuiz();

          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted, submitQuiz]);

  return (
    <div className="quiz-page">

      <div className="quiz-header">
        <h1 className="quiz-title">
          Quiz Questions
        </h1>

        <div className="timer">
          {Math.floor(timeLeft / 60)}:
          {(timeLeft % 60)
            .toString()
            .padStart(2, "0")}
        </div>
      </div>

      <div className="progress-box">
        Answered {Object.keys(answers).length} /
        {questions.length}
      </div>

      {questions.map((q, index) => (
        <div
          key={q.id}
          className="question-card"
        >
          <h3>
            Q{index + 1}. {q.questionText}
          </h3>

          <label className="option">
            <input
              type="radio"
              name={q.id}
              value={q.optionA}
              onChange={() =>
                handleAnswerChange(
                  q.id,
                  q.optionA
                )
              }
            />
            {q.optionA}
          </label>

          <label className="option">
            <input
              type="radio"
              name={q.id}
              value={q.optionB}
              onChange={() =>
                handleAnswerChange(
                  q.id,
                  q.optionB
                )
              }
            />
            {q.optionB}
          </label>

          <label className="option">
            <input
              type="radio"
              name={q.id}
              value={q.optionC}
              onChange={() =>
                handleAnswerChange(
                  q.id,
                  q.optionC
                )
              }
            />
            {q.optionC}
          </label>

          <label className="option">
            <input
              type="radio"
              name={q.id}
              value={q.optionD}
              onChange={() =>
                handleAnswerChange(
                  q.id,
                  q.optionD
                )
              }
            />
            {q.optionD}
          </label>
        </div>
      ))}

      <button
        className="submit-btn"
        onClick={submitQuiz}
        disabled={submitted}
      >
        Submit Quiz
      </button>

      {score !== null && (
        <div className="score-card">
          <h2>Your Score: {score}</h2>
        </div>
      )}
    </div>
  );
}

export default AttemptQuiz;