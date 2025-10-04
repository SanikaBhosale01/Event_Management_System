// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

import EventDetails from "./pages/EventDetails";
import UpcomingEvents from "./pages/UpcomingEvents";
import Home from "./pages/Home";
import MyRegistrations from "./pages/MyRegistrations";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import { AuthProvider, AuthContext } from "./context/AuthContext";
import "./App.css";
import AddEvent from "./pages/AddEvent";

function PrivateRoute({ children }) {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
}

function Layout({ children }) {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  // Hide Header/Footer on login and register pages
  const hideLayout = location.pathname === "/login" || location.pathname === "/register";

  return (
    <div className="dashboard-wrapper">
      {!hideLayout && <Header />}
      <div className="dashboard">
        <div className="main-content">{children}</div>
      </div>
      {!hideLayout && <Footer />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes */}
            <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
            <Route path="/addevents" element={<PrivateRoute><AddEvent /></PrivateRoute>} />
            <Route path="/eventdetails" element={<PrivateRoute><EventDetails /></PrivateRoute>} />
            <Route path="/upcomingevent" element={<PrivateRoute><UpcomingEvents /></PrivateRoute>} />
            <Route path="/myregistrations" element={<PrivateRoute><MyRegistrations /></PrivateRoute>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
