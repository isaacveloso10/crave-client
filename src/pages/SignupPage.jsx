import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
    <form onSubmit={handleSubmit}>
      <h1>Create an account</h1>
      <label>Name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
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
        {isSubmitting ? "Creating account..." : "Sign Up"}
      </button>
      {errorMessage && <p>{errorMessage}</p>}
    </form>
  );
}

export default SignupPage;
