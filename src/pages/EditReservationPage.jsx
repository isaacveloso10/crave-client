import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  getReservation,
  getAvailability,
  updateReservation,
} from "../services/reservation.service";

function EditReservationPage() {
  const [reservation, setReservation] = useState(null);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [availableTimes, setAvailableTimes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCheckingAvailability, setIsCheckingAvailability] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  async function fetchReservation() {
    setIsLoading(true);
    setErrorMessage("");
    const token = localStorage.getItem("authToken");
    try {
      const response = await getReservation(id, token);
      setReservation(response.data);
      setDate(response.data.date.split("T")[0]);
      setTime(response.data.time);
      setGuests(response.data.guests);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to fetch reservation",
      );
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    fetchReservation();
  }, [id]);

  async function handleCheckAvailability(e) {
    e.preventDefault();
    setIsCheckingAvailability(true);
    setErrorMessage("");
    setTime("");
    setAvailableTimes([]);
    setHasSearched(false);
    const token = localStorage.getItem("authToken");

    try {
      const response = await getAvailability(date, guests, id, token);
      setAvailableTimes(response.data.availableTimes);
      setHasSearched(true);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to check availability",
      );
    } finally {
      setIsCheckingAvailability(false);
    }
  }

 if (isLoading) {
  return (
    <main className="page-state">
      <p>Loading reservation...</p>
    </main>
  );
}

if (errorMessage && !reservation) {
  return (
    <main className="page-state">
      <h2>Something went wrong.</h2>
      <p>{errorMessage}</p>

      <Link to="/" className="booking-button">
        Back to Home
      </Link>
    </main>
  );
}

if (!reservation) {
  return (
    <main className="page-state">
      <h2>Reservation not found.</h2>

      <Link to="/" className="booking-button">
        Back to Home
      </Link>
    </main>
  );
}

if (reservation.status === "cancelled") {
  return (
    <main className="page-state">
      <h2>Reservation cancelled.</h2>
      <p>Cancelled reservations cannot be edited.</p>

      <Link
        to={`/reservations/${id}`}
        className="booking-button"
      >
        Back to Reservation Details
      </Link>
    </main>
  );
}

  function resetAvailability() {
    setTime("");
    setAvailableTimes([]);
    setHasSearched(false);
    setErrorMessage("");
  }

  async function handleUpdateReservation() {
    setIsSubmitting(true);
    setErrorMessage("");
    const token = localStorage.getItem("authToken");
    const requestBody = {
      date: date,
      time: time,
      guests: guests,
    };
    try {
      await updateReservation(id, requestBody, token);
      navigate(`/reservations/${id}`);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to edit reservation",
      );
    } finally {
      setIsSubmitting(false)
    }
  }

return (
  <main className="form-page">
    <div className="form-container booking-container">

      <h1>Edit Reservation.</h1>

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
              disabled={isCheckingAvailability || isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="guests">Number of guests</label>
            <input
              id="guests"
              type="number"
              value={guests}
              min={1}
              max={8}
              onChange={(e) => {
                setGuests(Number(e.target.value));
                resetAvailability();
              }}
              required
              disabled={isCheckingAvailability || isSubmitting}
            />
          </div>

        </div>

        <p className="current-time">
          Current reservation time: <strong>{reservation.time}</strong>
        </p>

        <button
          className="form-button"
          type="submit"
          disabled={isCheckingAvailability || isSubmitting}
        >
          {isCheckingAvailability ? "Checking..." : "Check Availability"}
        </button>

        {availableTimes.length > 0 && (
          <section className="availability-section">
            <h3>Available times</h3>

            <div className="time-slots">
              {availableTimes.map((slot) => (
                <button
                  className={`time-slot ${time === slot ? "selected" : ""}`}
                  key={slot}
                  type="button"
                  onClick={() => setTime(slot)}
                  disabled={isSubmitting || isCheckingAvailability}
                  aria-pressed={time === slot}
                >
                  {slot}
                </button>
              ))}
            </div>
          </section>
        )}

        {hasSearched && time && (
          <p className="selected-time">
            Selected time: <strong>{time}</strong>
          </p>
        )}

        {hasSearched && availableTimes.length === 0 && (
          <p className="form-message">No available time slots.</p>
        )}

        {errorMessage && (
          <p className="form-error">{errorMessage}</p>
        )}

        {hasSearched && availableTimes.includes(time) && (
          <button
            className="form-button confirm-button"
            type="button"
            onClick={handleUpdateReservation}
            disabled={isCheckingAvailability || isSubmitting}
          >
            {isSubmitting ? "Saving..." : "Save Changes"}
          </button>
        )}

      </form>

      <p className="form-footer">
        <Link to={`/reservations/${id}`}>
          ← Back to Reservation Details
        </Link>
      </p>

    </div>
  </main>
);
}

export default EditReservationPage;
