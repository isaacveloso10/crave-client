import { Link } from "react-router-dom";

function NavBar() {
    return <nav>
        <Link to="/">Table Now</Link>
        <Link to="/book-table">Book a Table</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Sign Up</Link>
    </nav>
}

export default NavBar;