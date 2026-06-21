import "./CreateQuiz.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CreateQuiz() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [totalMarks, setTotalMarks] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const quiz = {
      title,
      description,
      totalMarks,
    };

    try {
      await api.post("/quizzes", quiz);

      alert("Quiz Created Successfully");

      setTitle("");
      setDescription("");
      setTotalMarks("");

      navigate("/add-question");
    } catch (error) {
      alert("Failed to Create Quiz");
      console.error(error);
    }
  };

  return (
    <div className="create-page">
      <div className="create-card">

        <h1>Create Quiz</h1>

        <form onSubmit={handleSubmit}>

          <div className="input-group">
            <label>Quiz Title</label>
            <input
              type="text"
              placeholder="Enter quiz title"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Description</label>
            <textarea
              placeholder="Enter quiz description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              required
            />
          </div>

          <div className="input-group">
            <label>Total Marks</label>
            <input
              type="number"
              placeholder="Enter total marks"
              value={totalMarks}
              onChange={(e) =>
                setTotalMarks(e.target.value)
              }
              required
            />
          </div>

          <button type="submit">
            Create Quiz
          </button>

        </form>

      </div>
    </div>
  );
}

export default CreateQuiz;