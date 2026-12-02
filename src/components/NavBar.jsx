import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/auth.context";

function NavBar() {
  const { isLoggedIn, user, logOutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  function handleLogout() {
    logOutUser();
    navigate("/");
  }

return (
  <nav className="navbar">

    <div className="nav-left">
      {(!isLoggedIn || user.role === "customer") && (
        <Link to="/book-table">Book a Table</Link>
      )}

      {isLoggedIn && user.role === "staff" && (
        <Link to="/dashboard">Dashboard</Link>
      )}
    </div>

    <Link to="/" className="nav-logo">CRAVE.</Link>

    <div className="nav-right">
      {!isLoggedIn && (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </>
      )}

      {isLoggedIn && user.role === "staff" && (
        <Link to="/dashboard/tables">Manage Tables</Link>
      )}

      {isLoggedIn && user.role === "customer" && (
        <Link to="/my-reservations">My Reservations</Link>
      )}

      {isLoggedIn && (
        <button onClick={handleLogout}>Logout</button>
      )}
    </div>

  </nav>
);
}
export default NavBar
