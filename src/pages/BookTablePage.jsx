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
    <form onSubmit={handleCheckAvailability}>
      <h1>Book a table</h1>
      <label>Date</label>
      <input
        type="date"
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          resetAvailability();
        }}
        required
        disabled={isLoading || isSubmitting}
      />
      <label>Number of guests</label>
      <input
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
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Checking availability..." : "Check Availability"}
      </button>
      {errorMessage && <p>{errorMessage}</p>}
      {availableTimes.map((slot) => (
        <button type="button" key={slot} onClick={() => setTime(slot)}>
          {" "}
          {slot}
        </button>
      ))}
      {time && <p>Selected time: {time}</p>}
      {hasSearched && availableTimes.length === 0 && (
        <p>No available times. Please try another date.</p>
      )}
      {time && (
        <button
          type="button"
          onClick={handleCreateReservation}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Confirming..." : "Confirm Reservation"}
        </button>
      )}
    </form>
  );
}

export default BookTablePage;
