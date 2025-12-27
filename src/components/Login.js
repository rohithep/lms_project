import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { users } from "../data/temp";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    const selectedUser = users[role];

    if (
      selectedUser.email === email &&
      selectedUser.password === password
    ) {
      setUser({ role, ...selectedUser });
      navigate(`/${role}`);
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login">
      <h2>LMS Login</h2>

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="student">Student</option>
        <option value="trainer">Trainer</option>
        <option value="admin">Admin</option>
      </select>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      <p className="hint">
        Demo Password: <b>123456</b>
      </p>
    </div>
  );
};

export default Login;
