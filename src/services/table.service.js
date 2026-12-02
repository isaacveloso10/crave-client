import api from "./api";

function getTables(token) {
    return api.get("/tables", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
  }

function getTable(id, token) {
    return api.get(`/tables/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}

function createTable(requestBody, token) {
    return api.post("/tables", requestBody, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}

function updateTable(id, requestBody, token) {
    return api.patch(`/tables/${id}`, requestBody, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}

function deleteTable(id, token) {
    return api.delete(`/tables/${id}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
}

export { getTables, getTable, createTable, updateTable, deleteTable };

