import React, { useState } from "react";
import { Form, Button, Collapse, Row, Col, Container, InputGroup } from "react-bootstrap";
import { FiShoppingCart } from "react-icons/fi";
import img2 from "../images/img2.webp"

const Checkout = () => {
  const countries = {
    Pakistan: ['Faisalabad', 'Islamabad', 'Karachi', 'Lahore'],
    India: ['Delhi', 'Mumbai', 'Bangalore'],
    USA: ['New York', 'Los Angeles', 'Chicago'],
    UK: ['London', 'Manchester', 'Birmingham'],
  };

  const [payfastOpen, setPayfastOpen] = useState(false);
  const [codOpen, setCodOpen] = useState(false);
  const [billingOpen, setBillingOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState('Pakistan');
  const [cities, setCities] = useState(countries['Pakistan']);

  const handleCountryChange = (event) => {
    const country = event.target.value;
    setSelectedCountry(country);
    setCities(countries[country]);
  };

  return (
    <div className="checkout-wrapper">
    <Container fluid className="checkout-container">
      <div className="header-wrapper">
        <img src="./images/nishat-logo.png" alt="Logo" className="logo" />
        <FiShoppingCart />
      </div>
      <Row>
        <Col md={6} className="left-column">
          <div className="contact-wrapper">
            <h2 className="section-title">Contact</h2>
            <Button variant="link" className="btn-link">Log in</Button>
          </div>
          <Form>
            <Form.Group className="mb-3">
              <Form.Control type="email" placeholder="Email" />
            </Form.Group>
            <Form.Check label="Email me with news and offers" className="mb-4" />
            
            <h2 className="section-title">Delivery</h2>
            <Form.Select className="mb-3" value={selectedCountry} onChange={handleCountryChange}>
              {Object.keys(countries).map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </Form.Select>
            <Form.Select className="mb-3">
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </Form.Select>
            <Row>
              <Col md={6} className="mb-3">
                <Form.Control type="text" placeholder="First name" />
              </Col>
              <Col md={6} className="mb-3">
                <Form.Control type="text" placeholder="Last name" />
              </Col>
            </Row>
            <Form.Control className="mb-3" type="text" placeholder="Address" />
            <Form.Control className="mb-3" type="text" placeholder="Apartment, suite, etc. (optional)" />
            <Row>
              <Col md={6} className="mb-3">
                <Form.Control type="text" placeholder="City" />
              </Col>
              <Col md={6} className="mb-3">
                <Form.Control type="text" placeholder="Postal code (optional)" />
              </Col>
            </Row>
            <Form.Control className="mb-3" type="text" placeholder="Phone" />
            <Form.Check label="Save this information for next time" className="mb-4" />
            
            <h2 className="section-title">Shipping Method</h2>
            <div className="shipping-method">
              <p>Standard</p>
              <p>Rs 99.00</p>
            </div>
            
            <h2 className="section-title">Payment</h2>
            <p>All transactions are secure and encrypted.</p>
            <Form.Check
              type="radio"
              label="Debit - Credit Card"
              onClick={() => setPayfastOpen(!payfastOpen)}
            />
            <Collapse in={payfastOpen}>
              <div className="payment-info">After clicking “Pay now”, you will be redirected to Debit - Credit Card to complete your purchase securely.</div>
            </Collapse>
            <Form.Check type="radio" label="Cash on Delivery (COD)" />

            <h2 className="section-title">Billing Address</h2>
            <Form.Check type="radio" label="Same as shipping address" defaultChecked />
            <Form.Check type="radio" label="Use a different billing address" onClick={() => setBillingOpen(!billingOpen)} />
            <Collapse in={billingOpen}>
              <div className="billing-section">
                <Form.Select className="mb-3">
                  <option>Pakistan</option>
                  <option>India</option>
                  <option>USA</option>
                  <option>UK</option>
                </Form.Select>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Control type="text" placeholder="First name" />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Control type="text" placeholder="Last name" />
                  </Col>
                </Row>
                <Form.Control className="mb-3" type="text" placeholder="Address" />
                <Form.Control className="mb-3" type="text" placeholder="Apartment, suite, etc. (optional)" />
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Control type="text" placeholder="City" />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Control type="text" placeholder="Postal code (optional)" />
                  </Col>
                </Row>
              </div>
            </Collapse>

            <Button className="pay-btn mt-4">Pay Now</Button>
          </Form>
        </Col>
        
        <Col md={6} className="right-column">
          <div className="summary-card">
            <div className="product-details mb-4">
              <img src={img2} alt="Product" className="product-img" />
              <div>
                <strong>3 Piece - Gold Printed Embroidered Suit</strong>
                <p>Rs 20,980.00</p>
              </div>
            </div>
            <InputGroup className="mb-3 input-group-wrapper mb-4">
              <Form.Control placeholder="Discount code" />
              <Button className="apply-btn">Apply</Button>
            </InputGroup>
            <div className="d-flex justify-content-between mb-3">
              <span>Subtotal:</span>
              <span>Rs 20,980.00</span>
            </div>
            <div className="d-flex justify-content-between">
              <span>Shipping:</span>
              <span>Rs 99.00</span>
            </div>
            <hr />
            <div className="d-flex justify-content-between total">
              <span>Total:</span>
              <span>PKR Rs 21,079.00</span>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
    </div>
  );
};

export default Checkout;
