import { Routes, Route } from "react-router-dom";
import "./App.css";
import HomePage from "./pages/HomePage";
import BookTablePage from "./pages/BookTablePage";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import SignupPage from "./pages/SignupPage";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import StaffRoute from "./components/StaffRoute";
import ProtectedRoute from "./components/ProtectedRoute";
import BookingConfirmationPage from "./pages/BookingConfirmationPage";
import MyReservationsPage from "./pages/MyReservationsPage";
import ReservationDetailsPage from "./pages/ReservationDetailsPage";
import EditReservationPage from "./pages/EditReservationPage";
import ManageTablesPage from "./pages/ManageTablesPage";
import AddTablePage from "./pages/AddTablePage";
import EditTablePage from "./pages/EditTablePage";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/book-table" element={<BookTablePage />} />
        <Route
          path="/dashboard"
          element={
            <StaffRoute>
              <DashboardPage />
            </StaffRoute>
          }
        />
        <Route
          path="/reservations/:id/confirmation"
          element={
            <ProtectedRoute>
              <BookingConfirmationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-reservations"
          element={
            <ProtectedRoute>
              <MyReservationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reservations/:id"
          element={
            <ProtectedRoute>
              <ReservationDetailsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reservations/:id/edit"
          element={
            <ProtectedRoute>
              <EditReservationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/tables"
          element={
            <StaffRoute>
              <ManageTablesPage />
            </StaffRoute>
          }
        />
         <Route
          path="/dashboard/tables/add"
          element={
            <StaffRoute>
              <AddTablePage />
            </StaffRoute>
          }
        />
         <Route
          path="/dashboard/tables/:id/edit"
          element={
            <StaffRoute>
              <EditTablePage />
            </StaffRoute>
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
