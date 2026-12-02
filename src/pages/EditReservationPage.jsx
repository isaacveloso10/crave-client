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
    return <p>Loading reservation...</p>;
  }

  if (errorMessage && !reservation) {
    return <p>{errorMessage}</p>;
  }

  if (!reservation) {
    return <p>Reservation not found</p>;
  }

  if (reservation.status === "cancelled") {
    return <p>Cancelled reservations cannot be edited</p>;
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
    <div>
      <h1>Edit Reservation</h1>
      <form onSubmit={handleCheckAvailability}>
        <label>Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          disabled={isCheckingAvailability || isSubmitting}
        />
        <label>Number of guests:</label>
        <input
          type="number"
          value={guests}
          min={1}
          max={8}
          onChange={(e) => setGuests(Number(e.target.value))}
          required
          disabled={isCheckingAvailability || isSubmitting}
        />
        <p>Current reservation time: {reservation.time}</p>
        {time && <p>Selected time: {time}</p>}
        <button type="submit" disabled={isCheckingAvailability || isSubmitting}>
          {isCheckingAvailability ? "Checking..." : "Check Availability"}
        </button>
        {availableTimes.map((slot) => (
          <button key={slot} 
          type="button" 
          onClick={() => setTime(slot)}
          disabled={isSubmitting || isCheckingAvailability}>
            {slot}
            
          </button>
          
        ))}
        {hasSearched && availableTimes.includes(time) && (
        <button 
        type="button"
        onClick={handleUpdateReservation}
        disabled={isCheckingAvailability || isSubmitting}>
          {isSubmitting ? "Saving..." : "Save Changes"}
        </button>
  )}
  {hasSearched && availableTimes.length === 0 && (
  <p>No available time slots.</p>
)}

{errorMessage && <p>{errorMessage}</p>}
      </form>
      <Link to={`/reservations/${id}`}>Back to Reservation Details</Link>
    </div>
  );
}

export default EditReservationPage;
