import api from "./api";

function getAvailability(date, guests) {
    return api.get(`/availability?date=${date}&guests=${guests}`);
}

function createReservation(requestBody, token) {
    return api.post("/reservations", requestBody, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}

export { getAvailability, createReservation };

