import { Link } from "react-router-dom";
import hero from "../assets/hero.jpg";

function HomePage() {
  return (
    <main className="home-page">

      <section className="home-heading">
        <h1>CRAVE.</h1>

        <div className="home-subheading">
          <p>Restaurant & Bar</p>
          <p>Lisbon, Portugal</p>
        </div>
      </section>

      <section className="home-hero">
        <img src={hero} alt="Friends sharing food around a table" />
      </section>

      <section className="home-intro">
        <h2>Good food. Good company.</h2>
        <p>A place to eat, drink and stay a little longer.</p>
        <Link to="/book-table" className="booking-button">
          Book a Table
        </Link>
      </section>

    </main>
  );
}

export default HomePage;