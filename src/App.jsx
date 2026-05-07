import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import DoctorDashboard from './pages/DoctorDashboard';

// Placeholder components for the other pages until they are implemented
const AddCourse = () => <div className="container mt-5"><h2>Add Course (To Be Implemented)</h2></div>;
const StudentCourses = () => <div className="container mt-5"><h2>My Courses (To Be Implemented)</h2></div>;
const Requests = () => <div className="container mt-5"><h2>Requests (To Be Implemented)</h2></div>;
const ViewResults = () => <div className="container mt-5"><h2>View Results (To Be Implemented)</h2></div>;
const ReviewRequests = () => <div className="container mt-5"><h2>Review Requests (To Be Implemented)</h2></div>;

function App() {
  return (
    <Router>
      <div className="App bg-light min-vh-100">
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          
          {/* Student Routes */}
          <Route path="/student-dashboard" element={
            <ProtectedRoute allowedRole="Student">
              <StudentDashboard />
            </ProtectedRoute>
          } />
          <Route path="/add-course" element={
            <ProtectedRoute allowedRole="Student">
              <AddCourse />
            </ProtectedRoute>
          } />
          <Route path="/my-courses" element={
            <ProtectedRoute allowedRole="Student">
              <StudentCourses />
            </ProtectedRoute>
          } />
          <Route path="/requests" element={
            <ProtectedRoute allowedRole="Student">
              <Requests />
            </ProtectedRoute>
          } />
          <Route path="/view-results" element={
            <ProtectedRoute allowedRole="Student">
              <ViewResults />
            </ProtectedRoute>
          } />

          {/* Doctor Routes */}
          <Route path="/doctor-dashboard" element={
            <ProtectedRoute allowedRole="Doctor">
              <DoctorDashboard />
            </ProtectedRoute>
          } />
          <Route path="/review-requests" element={
            <ProtectedRoute allowedRole="Doctor">
              <ReviewRequests />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
