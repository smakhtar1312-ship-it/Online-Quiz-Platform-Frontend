import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("STUDENT");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/users/login", {
        email,
        password,
        role,
      });

      console.log(response.data);

      // Store user details
      localStorage.setItem("userId", response.data.id);
      localStorage.setItem("userName", response.data.name);
      localStorage.setItem("role", response.data.role);

      if (response.data.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/student");
      }

    } catch (error) {
      alert("Invalid Email, Password or Role");
      console.error(error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">

        <h2>Online Quiz Platform</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <br /><br />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <br /><br />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="STUDENT">Student</option>
            <option value="ADMIN">Admin</option>
          </select>

          <br /><br />

          <button type="submit">
            Login
          </button>

          <br /><br />

          <p style={{ textAlign: "center" }}>
            New Student?{" "}
            <span
              onClick={() => navigate("/register")}
              style={{
                color: "blue",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Register Here
            </span>
          </p>

        </form>

      </div>
    </div>
  );
}

export default Login;