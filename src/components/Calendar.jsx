import { Link } from "react-router-dom";

function Calendar({ reservations }) {
  const lunchTimes = ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30"];

  const dinnerTimes = ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];

 return (
  <div className="calendar">

    <section className="calendar-section">
      <h2>Lunch</h2>

      <div className="calendar-grid">
        {lunchTimes.map((slot) => (
          <div className="calendar-slot" key={slot}>

            <h3 className="slot-header">{slot}</h3>

            <div className="slot-content">

              {!reservations.some((reservation) => reservation.time === slot) && (
                <p className="empty-slot">No reservations</p>
              )}

              {reservations
                .filter((reservation) => reservation.time === slot)
                .map((reservation) => (
                  <div className="calendar-reservation" key={reservation._id}>

                    <h4>{reservation.user.name}</h4>

                    <p>
                      {reservation.guests} guests · Table {reservation.table.number}
                    </p>

                    <span className={`reservation-status ${reservation.status}`}>
                      {reservation.status}
                    </span>

                    <Link to={`/reservations/${reservation._id}`}>
                      View Details ↗
                    </Link>

                  </div>
                ))}

            </div>
          </div>
        ))}
      </div>
    </section>

    <section className="calendar-section">
      <h2>Dinner</h2>

      <div className="calendar-grid">
        {dinnerTimes.map((slot) => (
          <div className="calendar-slot" key={slot}>

            <h3 className="slot-header">{slot}</h3>

            <div className="slot-content">

              {!reservations.some((reservation) => reservation.time === slot) && (
                <p className="empty-slot">No reservations</p>
              )}

              {reservations
                .filter((reservation) => reservation.time === slot)
                .map((reservation) => (
                  <div className="calendar-reservation" key={reservation._id}>

                    <h4>{reservation.user.name}</h4>

                    <p>
                      {reservation.guests} guests · Table {reservation.table.number}
                    </p>

                    <span className={`reservation-status ${reservation.status}`}>
                      {reservation.status}
                    </span>

                    <Link to={`/reservations/${reservation._id}`}>
                      View Details ↗
                    </Link>

                  </div>
                ))}

            </div>
          </div>
        ))}
      </div>
    </section>

  </div>
);
}

export default Calendar;
