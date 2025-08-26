import React, { useState } from 'react';
import MainHeader from '../Components/MainHeader';
import { Container, Row, Col, Button, Form, InputGroup } from 'react-bootstrap';
import { FaPlus, FaMinus } from 'react-icons/fa';
import img1 from "../images/img1.webp"
import Footer from '../Components/Footer';
import { RiDeleteBin6Line } from "react-icons/ri";



function ShoppingCart() {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(quantity + 1);
  const decrement = () => quantity > 1 && setQuantity(quantity - 1);

  return (
    <div className="shopping-cart-wrapper">
      <MainHeader />
      <Container fluid className="shopping-cart">
        {/* Shopping Cart Banner */}
        <Row className="cart-banner">
          <Col>
            <h2 className='mt-5'>Shopping Cart</h2>
          </Col>
        </Row>

        {/* Cart Table */}
        <Container className="cart-container">
          <Row className="cart-header">
            <Col md={6} style={{textAlign:"justify"}}>Product</Col>
            <Col md={2}>Price</Col>
            <Col md={2}>Quantity</Col>
            <Col md={2}>Total</Col>
          </Row>

          <Row className="cart-item">
            <Col md={6} className="product-info">
              <img
                src={img1}
                alt="Product"
                className="product-image"
              />
              <h5>3 Piece - Gold Printed Embroidered Suit - 42501424 sp</h5>
            </Col>
            <Col md={2} className="product-price">Rs. 10,490.00</Col>
            <Col md={2} className="quantity-controls">
              <InputGroup>
                <Button variant="outline-secondary" className="qty-btn" onClick={decrement}>
                  <FaMinus />
                </Button>
                <Form.Control type="text" value={quantity} readOnly />
                <Button variant="outline-secondary" className="qty-btn" onClick={increment}>
                  <FaPlus />
                </Button>
              </InputGroup>
            </Col>
            <Col md={2} className="total-price">Rs. {quantity * 10490}</Col>
          </Row>

          {/* Order Note & Coupon */}
          <Row className="order-note">
            <Col md={6}>
              <Form.Group controlId="orderNote">
                <Form.Label>Add Order Note</Form.Label>
                <Form.Control as="textarea" rows={3} placeholder="How can we help you?" />
              </Form.Group>
            </Col>
            <Col md={6}>
           <div className="sub-total">
           <h3>Subtotal: Rs. 20,980.00</h3>
           <p>All charges are billed in PKR. While the content of your cart is currently displayed in , the checkout will use PKR at the most current exchange rate.</p>
         <a href="/checkout">
         <Button className="checkout-btn">Check Out</Button>
         </a>
           </div>
            </Col>
          </Row>

          <Row className="coupon-section">
            <Col md={6}>
              <Form.Group controlId="coupon">
                <Form.Label>Coupon:</Form.Label>
                <p>Coupon code will work on checkout page</p>
                <Form.Control type="text" placeholder="Coupon code" />
              </Form.Group>
            </Col>
          </Row>

          {/* GST Notice */}
          <Row className="gst-note">
            <Col md={12}>
              <p className="gst-text">
                *Note: As per the federal budget 2024-25, GST has increased from 15% to 18% applicable to all existing products w.e.f July 1st, 2024.
              </p>
            </Col>
          </Row>
        </Container>
      </Container>

      <Footer/>
    </div>
  );
}

export default ShoppingCart;
