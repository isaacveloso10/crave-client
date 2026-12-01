import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/auth.context";

function StaffRoute({ children }) {
    const { isLoggedIn, isLoading, user } = useContext(AuthContext);

    if(isLoading){
        return <p>Loading...</p>
    }

    if(!isLoggedIn){
        return <Navigate to="/login" replace />;
    }

    if (user.role !== "staff") {
    return <Navigate to="/" replace />;
}

    return children
}

export default StaffRoute;