import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth.context";
import {
  getAvailability,
  createReservation,
} from "../services/reservation.service";

function BookTablePage() {
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(1);
  const [time, setTime] = useState("");
  const [availableTimes, setAvailableTimes] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();
  const { isLoggedIn } = useContext(AuthContext);

  async function handleCheckAvailability(e) {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");
    setTime("");
    setAvailableTimes([]);
    setHasSearched(false);

    try {
      const response = await getAvailability(date, guests);
      setAvailableTimes(response.data.availableTimes);
      setHasSearched(true);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to check availability",
      );
    } finally {
      setIsLoading(false);
    }
  }

  function resetAvailability() {
    setTime("");
    setAvailableTimes([]);
    setHasSearched(false);
    setErrorMessage("");
  }

  async function handleCreateReservation() {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    setIsSubmitting(true);
    setErrorMessage("");
    const token = localStorage.getItem("authToken");
    const requestBody = {
      date: date,
      time: time,
      guests: guests,
    };
    try {
      const response = await createReservation(requestBody, token);
      navigate(`/reservations/${response.data._id}/confirmation`);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to create reservation",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
  <main className="form-page">
    <div className="form-container booking-container">

      <h1>Book a table.</h1>

      <form onSubmit={handleCheckAvailability}>

        <div className="booking-fields">

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                resetAvailability();
              }}
              required
              disabled={isLoading || isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="guests">Number of guests</label>
            <input
              id="guests"
              type="number"
              value={guests}
              onChange={(e) => {
                setGuests(Number(e.target.value));
                resetAvailability();
              }}
              min={1}
              max={8}
              required
              disabled={isLoading || isSubmitting}
            />
          </div>

        </div>

        <button
          className="form-button"
          type="submit"
          disabled={isLoading || isSubmitting}
        >
          {isLoading ? "Checking availability..." : "Check Availability"}
        </button>

        {availableTimes.length > 0 && (
          <section className="availability-section">
            <h3>Available times</h3>

            <div className="time-slots">
              {availableTimes.map((slot) => (
                <button
                  className={`time-slot ${time === slot ? "selected" : ""}`}
                  type="button"
                  key={slot}
                  onClick={() => setTime(slot)}
                  disabled={isSubmitting}
                  aria-pressed={time === slot}
                >
                  {slot}
                </button>
              ))}
            </div>
          </section>
        )}

        {time && (
          <p className="selected-time">Selected time: {time}</p>
        )}

        {hasSearched && availableTimes.length === 0 && (
          <p className="form-message">
            No available times. Please try another date.
          </p>
        )}

        {errorMessage && (
          <p className="form-error">{errorMessage}</p>
        )}

        {time && (
          <button
            className="form-button confirm-button"
            type="button"
            onClick={handleCreateReservation}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Confirming..." : "Confirm Reservation"}
          </button>
        )}

      </form>
    </div>
  </main>
);
}

export default BookTablePage;
