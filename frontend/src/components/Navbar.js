import React, { useState, useEffect } from 'react';
import { Navbar as BootstrapNavbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  // Listen for storage changes (when user logs in/out in another tab)
  useEffect(() => {
    const handleStorageChange = () => {
      const userData = localStorage.getItem('user');
      setUser(userData ? JSON.parse(userData) : null);
    };

    window.addEventListener('storage', handleStorageChange);
    // Also listen for custom event for same-tab logout
    window.addEventListener('userLogout', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('userLogout', handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    // Dispatch custom event for same-tab logout
    window.dispatchEvent(new Event('userLogout'));
    navigate('/');
  };

  return (
    <BootstrapNavbar bg="white" variant="light" expand="lg" className="navbar-shadow">
      <Container>
        <BootstrapNavbar.Brand href="/" className="fw-bold text-success me-auto">
          PakClassified
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          <Nav className="mx-auto">
            <LinkContainer to="/">
              <Nav.Link className="fw-semibold">Home</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/about">
              <Nav.Link className="fw-semibold">About</Nav.Link>
            </LinkContainer>
            <NavDropdown title="Categories" id="categories-dropdown" className="fw-semibold">
              <LinkContainer to="/category/suv">
                <NavDropdown.Item>SUV</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/category/sedan">
                <NavDropdown.Item>Sedan</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/category/crossover">
                <NavDropdown.Item>Crossover</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/category/hatchback">
                <NavDropdown.Item>Hatchback</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/category/wagon">
                <NavDropdown.Item>Wagon</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/category/sports">
                <NavDropdown.Item>Sports</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/category/hybrid">
                <NavDropdown.Item>Hybrid</NavDropdown.Item>
              </LinkContainer>
              <LinkContainer to="/category/convertible">
                <NavDropdown.Item>Convertible</NavDropdown.Item>
              </LinkContainer>
            </NavDropdown>
            <LinkContainer to="/contact">
              <Nav.Link className="fw-semibold">Contact</Nav.Link>
            </LinkContainer>
          </Nav>
          <Nav>
            <LinkContainer to="/post-ad">
              <Nav.Link className="btn btn-success text-white fw-semibold mx-2">
                📢 Post Advertisement
              </Nav.Link>
            </LinkContainer>
            {user ? (
              <>
                <NavDropdown 
                  title={
                    <div 
                      className="rounded-circle bg-success d-inline-flex align-items-center justify-content-center text-white"
                      style={{ 
                        width: '40px', 
                        height: '40px', 
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        border: '2px solid #fff',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                      }}
                    >
                      👤
                    </div>
                  } 
                  id="user-dropdown" 
                  className="me-2"
                >
                  <div className="px-3 py-2 text-center border-bottom">
                    <div className="mb-2">
                      <div 
                        className="rounded-circle bg-success d-inline-flex align-items-center justify-content-center text-white mx-auto"
                        style={{ 
                          width: '60px', 
                          height: '60px', 
                          fontSize: '2rem'
                        }}
                      >
                        👤
                      </div>
                    </div>
                    <strong>{user.name}</strong>
                    <div className="text-muted small">{user.email}</div>
                  </div>
                  <NavDropdown.Divider />
                  <LinkContainer to="/profile">
                    <NavDropdown.Item>Profile</NavDropdown.Item>
                  </LinkContainer>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
                </NavDropdown>
              </>
            ) : (
              <>
                <LinkContainer to="/login">
                  <Nav.Link className="btn btn-outline-success fw-semibold me-2">Login</Nav.Link>
                </LinkContainer>
                <LinkContainer to="/signup">
                  <Nav.Link className="btn btn-success text-white fw-semibold">Sign Up</Nav.Link>
                </LinkContainer>
              </>
            )}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;