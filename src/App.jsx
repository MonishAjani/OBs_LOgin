import "./App.css";
import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/home/Home";
import ObservabilityDetails from "./pages/observabilitydetails/ObservabilityDetails";
import LoginPage from "./panels/login/login-page";
import SignupPage from "./panels/signup/signup-page";
import ScrollToTop from "./helpers/scrolltotop";

function App() {
  // Check if user is authenticated (for demo purposes)
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Check localStorage on component mount to see if user is logged in
  useEffect(() => {
    const checkAuth = () => {
      const loggedIn = localStorage.getItem("isLoggedIn");
      setIsAuthenticated(loggedIn === "true");
    };
    
    // Check auth on mount
    checkAuth();
    
    // Also add event listener for storage changes (in case login state changes in another tab)
    window.addEventListener("storage", checkAuth);
    
    return () => {
      window.removeEventListener("storage", checkAuth);
    };
  }, []);

  // Protected route component
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" />;
    }
    return children;
  };

  return (
    <>
      <div className="w-full">
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Default route - show login if not authenticated, home if authenticated */}
            <Route path="/" element={
              isAuthenticated ?
                <Home /> :
                <Navigate to="/login" />
            } />
            
            {/* Login route - redirect to home if already authenticated */}
            <Route path="/login" element={
              isAuthenticated ?
                <Navigate to="/" /> :
                <LoginPage />
            } />
            
            <Route path="/signup" element={<SignupPage />} />
            
            {/* Protected routes */}
            <Route path="/details/:id" element={
              isAuthenticated ?
                <ObservabilityDetails /> :
                <Navigate to="/login" />
            } />
            
            {/* Redirect all other routes */}
            <Route path="*" element={
              isAuthenticated ?
                <Navigate to="/" /> :
                <Navigate to="/login" />
            } />
          </Routes>
        </Router>
      </div>
    </>
  );
}

export default App;
