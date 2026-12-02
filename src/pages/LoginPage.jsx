import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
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
  <main className="form-page">
    <div className="form-container">

      <h1>Welcome back.</h1>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {errorMessage && (
          <p className="form-error">{errorMessage}</p>
        )}

        <button
          className="form-button"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Logging in..." : "Login"}
        </button>

      </form>

      <p className="form-footer">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>

    </div>
  </main>
);
}
export default LoginPage