import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/auth.context";

function ProtectedRoute({ children }) {
    const { isLoggedIn, isLoading } = useContext(AuthContext);

   if (isLoading) {
  return (
    <main className="page-state">
      <p>Loading...</p>
    </main>
  );
}

    if(!isLoggedIn){
        return <Navigate to="/login" replace />;
    }

    return children
}

export default ProtectedRoute;