import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import MainLayout from "../Layouts/MainLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import NotFound from "../pages/NotFound";

const ProtectedRoute = ({ children }) => {
  const { user } = useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
};

const AppRoutes = () => (
  <Router>
    <MainLayout>
      <Routes>
        <Route path="/login" element={<Login />} /> {/* დაუცველი */}
        <Route path="/register" element={<Register />} /> {/* დაუცველი */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />{" "}
        {/* დაცული */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MainLayout>
  </Router>
);

export default AppRoutes;
