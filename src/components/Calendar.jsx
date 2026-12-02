import { Link } from "react-router-dom";

function Calendar({ reservations }) {
  const lunchTimes = ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30"];

  const dinnerTimes = ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];

  return (
    <div>
      <h1>Lunch</h1>

      {lunchTimes.map((slot) => (
        <div key={slot}>
          <h3>{slot}</h3>
          {reservations
            .filter((reservation) => reservation.time === slot)
            .map((reservation) => (
              <div key={reservation._id}>
                <p>{reservation.user.name}</p>
                <p>Guests: {reservation.guests}</p>
                <p>Table: {reservation.table.number} </p>
                <p>Status: {reservation.status}</p>
                <Link to={`/reservations/${reservation._id}`}>
                  View Details
                </Link>
              </div>
            ))}
        </div>
      ))}

      <h1>Dinner</h1>
      {dinnerTimes.map((slot) => (
        <div key={slot}>
          <h3>{slot}</h3>
          {reservations
            .filter((reservation) => reservation.time === slot)
            .map((reservation) => (
              <div key={reservation._id}>
                <p>{reservation.user.name}</p>
                <p>Guests: {reservation.guests}</p>
                <p>Table: {reservation.table.number}</p>
                <p>Status: {reservation.status}</p>
                <Link to={`/reservations/${reservation._id}`}>
                  View Details
                </Link>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

export default Calendar;
