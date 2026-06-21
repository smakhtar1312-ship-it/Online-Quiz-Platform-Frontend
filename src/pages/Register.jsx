import "./Register.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        const user = {
            name,
            email,
            password,
            role: "STUDENT"
        };

        try {
            await api.post("/users", user);

            alert("Registration Successful");

            navigate("/");
        } catch (error) {
            alert("Registration Failed");
            console.error(error);
        }
    };

    return (
        <div className="register-container">
            <div className="register-box">

                <h2>Student Registration</h2>

                <form onSubmit={handleRegister}>

                    <input
                        type="text"
                        placeholder="Enter Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <br /><br />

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

                    <button type="submit">
                        Register
                    </button>

                    <br /><br />

                    <p>
                        Already Registered?{" "}
                        <span
                            onClick={() => navigate("/")}
                            style={{
                                color: "blue",
                                cursor: "pointer",
                                fontWeight: "bold"
                            }}
                        >
                            Login Here
                        </span>
                    </p>

                </form>
            </div>
        </div>
    );
}

export default Register;