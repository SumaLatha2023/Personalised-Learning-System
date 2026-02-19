import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { StudentProvider, StudentContext } from "./context/StudentContext";
import { useContext } from "react";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Home from "./pages/Home"; 
import Dashboard from "./pages/Dashboard";
import Quiz from "./pages/Quiz";

function ProtectedRoute({ children }) {
  const { studentId } = useContext(StudentContext);
  return studentId ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Routes>
          {/* Login route */}
          <Route path="/login" element={<Login />} />

          {/* Home route */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Layout><Home /></Layout>
              </ProtectedRoute>
            }
          />

          {/* Quiz route */}
          <Route
            path="/quiz"
            element={
              <ProtectedRoute>
                <Layout><Quiz /></Layout>
              </ProtectedRoute>
            }
          />

          {/* Dashboard route */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout><Dashboard /></Layout>
              </ProtectedRoute>
            }
          />

          {/* Default fallback */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;
