import { useState } from "react";
import axios from "axios";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await axios.post("http://localhost:8081/auth/login", {
        username,
        password
      });

      if (!res.data) {
        alert("Invalid username or password");
        return;
      }

      localStorage.setItem("user", JSON.stringify(res.data));
      window.location = "/dashboard";

    } catch (err) {
      console.error(err);
      alert("Check if backend is running on port 8081");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <input
        placeholder="Username"
        onChange={e => setUsername(e.target.value)}
      />

      <input
        placeholder="Password"
        type="password"
        onChange={e => setPassword(e.target.value)}
      />

      <button onClick={login}>Login</button>
    </div>
  );
}

export default Login;