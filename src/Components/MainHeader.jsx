import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { FaSearch, FaUser, FaShoppingCart, FaTruck } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import img from "../images/unstitched.webp";
import ftb from "../images/ftb.webp";
import luxury from "../images/luxury.webp";
import men from "../images/men.avif";
import pret from "../images/pret.webp";

function MainHeader() {
    const location = useLocation();
    
    // Define main pages where category section should be visible
    const mainPages = ["/new", "/women", "/luxury", "/men", "/accessories"];
    
    return (
     <>
      <header className="header fixed-top">
        <div className="top-banner">
          "Step into the Season: Fresh Styles, Endless Sunshine" <span>Shop Now</span>
        </div>
        <Navbar expand="lg" className="main-nav">
          <Container>
            <Navbar.Brand href="#" className="logo">Clothing</Navbar.Brand>
            <Nav className="mx-auto">
              <Nav.Link href="/new">NEW IN</Nav.Link>
              <Nav.Link href="/women">WOMEN</Nav.Link>
              <Nav.Link href="/luxury">LUXURY</Nav.Link>
              <Nav.Link href="/men">MEN</Nav.Link>
              <Nav.Link href="/home">HOME</Nav.Link>
              <Nav.Link href="/accessories">ACCESSORIES</Nav.Link>
            </Nav>
            <div className="nav-icons">
              <FaSearch />
              <FaUser />
              <FaTruck />
              <FaShoppingCart />
            </div>
          </Container>
        </Navbar>
      </header>
      
      {/* Show category section only on main pages */}
      {mainPages.includes(location.pathname) && (
        <div className="category-section">
          <Container>
            <div className="category-tabs">
              <div className="category-item">
                <img src={img} alt="Unstitched" />
                <p>Unstitched</p>
              </div>
              <div className="category-item">
                <img src={ftb} alt="FTB" />
                <p>FTB</p>
              </div>
              <div className="category-item">
                <img src={luxury} alt="Pret" />
                <p>Pret</p>
              </div>
              <div className="category-item">
                <img src={pret} alt="Luxury" />
                <p>Luxury</p>
              </div>
              <div className="category-item">
                <img src={men} alt="Men" />
                <p>Men</p>
              </div>
              <div className="category-item">
                <img src={img} alt="Bottoms" />
                <p>Bottoms</p>
              </div>
              <div className="category-item">
                <img src={img} alt="Fashion" />
                <p>Fashion</p>
              </div>
            </div>
          </Container>
        </div>
      )}
     </>
    );
}

export default MainHeader;
