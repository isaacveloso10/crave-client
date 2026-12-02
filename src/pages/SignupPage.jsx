import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signup } from "../services/auth.service";

function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const requestBody = {
      name: name,
      email: email,
      password: password,
    };
    try {
      await signup(requestBody);
      navigate("/login");

    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Signup failed");
    }
    finally {
    setIsSubmitting(false);
}
  }

  return (
  <main className="form-page">
    <div className="form-container">

      <h1>Create an account.</h1>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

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
          {isSubmitting ? "Creating account..." : "Sign Up"}
        </button>

      </form>

      <p className="form-footer">
        Already have an account? <Link to="/login">Login</Link>
      </p>

    </div>
  </main>
);
}

export default SignupPage;
