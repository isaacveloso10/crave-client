import api from "./api";

function getAvailability(date, guests, reservationId, token) {
  if (reservationId) {
    return api.get(
      `/availability?date=${date}&guests=${guests}&reservationId=${reservationId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  }

  return api.get(`/availability?date=${date}&guests=${guests}`);
}

function createReservation(requestBody, token) {
    return api.post("/reservations", requestBody, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}

function getReservation(id, token) {
    return api.get(`/reservations/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}

function getMyReservations(token) {
     return api.get("/reservations/mine", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}

function updateReservation(id, requestBody, token) {
    return api.patch(`/reservations/${id}`, requestBody, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}

function getReservations(date, token){
    return api.get(
      `/reservations?date=${date}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
}

function deleteReservation(id, token) {
    return api.delete(`/reservations/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}

export { getAvailability, createReservation, getReservation, getMyReservations, 
    updateReservation, getReservations, deleteReservation };

