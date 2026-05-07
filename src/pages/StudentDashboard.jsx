import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const StudentDashboard = () => {
  return (
    <Container className="mt-5">
      <h2 className="mb-4 fw-bold">Student Dashboard</h2>
      <Row className="g-4">
        <Col md={3}>
          <Card className="h-100 shadow-sm border-0 hover-card text-center text-decoration-none" as={Link} to="/add-course">
            <Card.Body className="d-flex flex-column justify-content-center align-items-center p-5">
              <h4 className="fw-bold mb-0 text-primary">Add Course</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="h-100 shadow-sm border-0 hover-card text-center text-decoration-none" as={Link} to="/my-courses">
            <Card.Body className="d-flex flex-column justify-content-center align-items-center p-5">
              <h4 className="fw-bold mb-0 text-success">My Courses</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="h-100 shadow-sm border-0 hover-card text-center text-decoration-none" as={Link} to="/requests">
            <Card.Body className="d-flex flex-column justify-content-center align-items-center p-5">
              <h4 className="fw-bold mb-0 text-warning">Request Equivalency</h4>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3}>
          <Card className="h-100 shadow-sm border-0 hover-card text-center text-decoration-none" as={Link} to="/view-results">
            <Card.Body className="d-flex flex-column justify-content-center align-items-center p-5">
              <h4 className="fw-bold mb-0 text-info">View Results</h4>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default StudentDashboard;
