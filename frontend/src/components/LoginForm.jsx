import "../styles/LoginForm.css";
import { useState } from "react";


function LoginForm() {
  
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

   const handleLogin = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      setMessage("Login Successful");

      // Later you can navigate to Dashboard here
      // navigate("/dashboard");

      console.log(data);
    } else {
      setMessage(data.message);
    }
  } catch (error) {
    console.error("Error:", error);
    setMessage("Server Error");
  }
};
  return (
    <div className="login-card">
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <label>Username</label>
        <input 
        type="text" 
        placeholder="Enter your username"
        value={username}
        onChange={(e) => setUsername(e.target.value)} 
        />

        <label>Password</label>
        <input 
        type="password" 
        placeholder="Enter your password"
        value={password} 
        onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

export default LoginForm;