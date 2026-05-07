import React from 'react';
import { Navbar as BootstrapNavbar, Nav, Container, Button } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  if (!token) return null; // Don't show navbar if not logged in

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="mb-4 shadow">
      <Container>
        <BootstrapNavbar.Brand as={Link} to={role === 'Student' ? '/student-dashboard' : '/doctor-dashboard'}>
          AI Equivalency System
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {role === 'Student' && (
              <>
                <Nav.Link as={Link} to="/student-dashboard">Dashboard</Nav.Link>
                <Nav.Link as={Link} to="/add-course">Add Course</Nav.Link>
                <Nav.Link as={Link} to="/my-courses">My Courses</Nav.Link>
                <Nav.Link as={Link} to="/requests">Requests</Nav.Link>
              </>
            )}
            {role === 'Doctor' && (
              <>
                <Nav.Link as={Link} to="/doctor-dashboard">Dashboard</Nav.Link>
                <Nav.Link as={Link} to="/review-requests">Review Requests</Nav.Link>
              </>
            )}
          </Nav>
          <Button variant="outline-light" onClick={handleLogout}>Logout</Button>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
