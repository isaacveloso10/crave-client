import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <h1>404.</h1>
      <h2>Page not found.</h2>
      <p>The page you're looking for doesn't exist.</p>

      <Link to="/" className="booking-button">
        Back to Home
      </Link>
    </main>
  );
}

export default NotFoundPage;