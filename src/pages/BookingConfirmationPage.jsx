import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { getReservation } from "../services/reservation.service"

function BookingConfirmationPage() {
    const [reservation, setReservation] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("")
    const { id } = useParams();

    async function fetchReservation() {
        const token = localStorage.getItem("authToken");
        try {
            const response = await getReservation(id, token)
            setReservation(response.data)
        } catch (error) {
            setErrorMessage(
        error.response?.data?.message || "Failed to fetch reservation",
      );
        }finally{
            setIsLoading(false)
        }
}
    useEffect(() => {
        fetchReservation()
}, [id]);

    if (isLoading) {
    return <p>Loading reservation...</p>;
}

    if(errorMessage){
        return <p>{errorMessage}</p>
    }

    if (!reservation){
        return <p>Reservation not found</p>
    }

 return (
    <div>
        <h1>
    {reservation.status === "confirmed"
        ? "Reservation confirmed!"
        : "Reservation cancelled"}
</h1>
        <p>Date: {reservation.date.split("T")[0]}</p>
        <p>Time: {reservation.time}</p>
        <p>Number of guests: {reservation.guests}</p>
        <p>Table number: {reservation.table.number} </p>
        <p>Reservation status: {reservation.status}</p>

        <Link to="/">Back to Home</Link>
        <Link to="/book-table">Book Another Table</Link>
    </div>
);
}

export default BookingConfirmationPage