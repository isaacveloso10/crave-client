import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth.service";
import { AuthContext } from "../context/auth.context";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { storeToken, authenticateUser } = useContext(AuthContext);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const requestBody = {
      email: email,
      password: password
    };
    try {
      const response = await login(requestBody);
      storeToken(response.data.authToken);
      const authenticatedUser = await authenticateUser();

      if (!authenticatedUser) {
    setErrorMessage("Authentication failed");
    return;
}

      if(authenticatedUser.role === "staff") {
        navigate("/dashboard");
      }
      else {
        navigate("/book-table")
      }

    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Login failed");
    }
    finally {
    setIsSubmitting(false);
}
  }

  return (
    <form onSubmit={handleSubmit}>   
      <h1>Login</h1>
      <label>Email</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <label>Password</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Logging in..." : "Login"}
      </button>
      {errorMessage && <p>{errorMessage}</p>}
    </form>
  )
}

export default LoginPage