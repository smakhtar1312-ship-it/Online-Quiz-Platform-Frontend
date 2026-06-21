import "./AddQuestion.css";
import { useState } from "react";
import api from "../services/api";

function AddQuestion() {
  const [quizId, setQuizId] = useState("");
  const [questionText, setQuestionText] = useState("");
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [optionC, setOptionC] = useState("");
  const [optionD, setOptionD] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [marks, setMarks] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const question = {
      questionText,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer,
      marks,
      quiz: {
        id: quizId,
      },
    };

    try {
      await api.post("/questions", question);

      alert("Question Added Successfully");

      setQuestionText("");
      setOptionA("");
      setOptionB("");
      setOptionC("");
      setOptionD("");
      setCorrectAnswer("");
      setMarks("");

    } catch (error) {
      alert("Failed to Add Question");
      console.error(error);
    }
  };

  return (
    <div className="question-page">
      <div className="question-card">

        <h1>Add Question</h1>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Quiz ID</label>
            <input
              type="number"
              placeholder="Enter Quiz ID"
              value={quizId}
              onChange={(e) =>
                setQuizId(e.target.value)
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Question</label>
            <textarea
              placeholder="Enter Question"
              value={questionText}
              onChange={(e) =>
                setQuestionText(e.target.value)
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Option A</label>
            <input
              type="text"
              placeholder="Option A"
              value={optionA}
              onChange={(e) =>
                setOptionA(e.target.value)
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Option B</label>
            <input
              type="text"
              placeholder="Option B"
              value={optionB}
              onChange={(e) =>
                setOptionB(e.target.value)
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Option C</label>
            <input
              type="text"
              placeholder="Option C"
              value={optionC}
              onChange={(e) =>
                setOptionC(e.target.value)
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Option D</label>
            <input
              type="text"
              placeholder="Option D"
              value={optionD}
              onChange={(e) =>
                setOptionD(e.target.value)
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Correct Answer</label>
            <input
              type="text"
              placeholder="Correct Answer"
              value={correctAnswer}
              onChange={(e) =>
                setCorrectAnswer(e.target.value)
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Marks</label>
            <input
              type="number"
              placeholder="Marks"
              value={marks}
              onChange={(e) =>
                setMarks(e.target.value)
              }
              required
            />
          </div>

          <button type="submit">
            Add Question
          </button>

        </form>
      </div>
    </div>
  );
}

export default AddQuestion;