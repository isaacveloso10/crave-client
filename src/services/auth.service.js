import api from "./api";

function signup(requestBody) {

    return api.post("/auth/signup", requestBody);

}

function login(requestBody) {
    
    return api.post("/auth/login", requestBody);

}

function verify(token) {

    return api.get("/auth/verify", {
    headers: {
        Authorization: `Bearer ${token}`
    }
});
}

export { signup, login, verify };