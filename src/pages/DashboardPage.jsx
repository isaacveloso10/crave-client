import { useState, useEffect } from "react";
import { getReservations } from "../services/reservation.service";
import Calendar from "../components/Calendar";

function DashboardPage() {
  const [reservations, setReservations] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  async function fetchReservations() {
    setIsLoading(true);
    setErrorMessage("");
    const token = localStorage.getItem("authToken");

    try {
      const reservations = await getReservations(date, token);
      setReservations(reservations.data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Failed to fetch reservations",
      );
    } finally {
      setIsLoading(false);
    }
  }
   useEffect(() => {
  fetchReservations();
}, [date]);
  return (
    <div>
      <label>Date</label>
      <input
        type="date"
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
        }}
        required
      />
{isLoading && <p>Loading reservations...</p>}

{errorMessage && <p>{errorMessage}</p>}

{!isLoading && !errorMessage && (
  <Calendar reservations={reservations} />
)}    </div>
    )}
  



export default DashboardPage