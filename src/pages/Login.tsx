
import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!username.trim()) {
      return;
    }

    login(username.trim());
    navigate("/");
  };

  return (
    <main className="login-page">
      <h1>Welcome to ReelTrack.</h1>
      <p>Sign in to access your personal movie collection.</p>

      <form onSubmit={handleLogin}>
        <label htmlFor="username">Your name</label>

        <input
          id="username"
          type="text"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Enter your name"
          required
        />

        <button type="submit">Enter ReelTrack</button>
      </form>
    </main>
  );
}

export default Login;
