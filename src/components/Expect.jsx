import React from "react";
import img2 from "../images/star.png";
import { Row, Col, Container } from "react-bootstrap";
import PBar from "./PBar";
import ExpectMap from "./ExpectMap";
import expectbg from "../images/expectbg.png"

function Expect() {
  return (
    <div style={{backgroundImage:`url(${expectbg})`, backgroundSize:"cover", backgroundRepeat:"no-repeat", padding:"20px", marginTop:"40px"}}>
      <Container style={{marginTop:"60px"}}>
        <h3 className="fs-4">
        <span>
          <img src={img2} alt="star" className="me-3" />
        </span>
        WHAT TO EXPECT
      </h3>
      <p className="fs-1 fw-semibold">
        When You Choose Residential
        <br />
        Cleaning
      </p>

      </Container>
      <Container className="mb-200">
        <Row>
          {/* Left side with progress bars */}
          <Col md={5}>
            <p className="d-flex justify-content-between pt-5 fs-5 fw-semibold">
              Professional Expertise <span className="ms-5">95%</span>
            </p>
            <PBar num={95} />

            <p className="d-flex justify-content-between pt-3 fs-5 fw-semibold">
              Customer Satisfaction <span className="ms-5">98%</span>
            </p>
            <PBar num={98} />

            <p className="d-flex justify-content-between pt-3 fs-5 fw-semibold">
              Nation Coverage <span className="ms-5">98%</span>
            </p>
            <PBar num={98} />

            <p className="d-flex justify-content-between pt-3 fs-5 fw-semibold">
              Flexible Transparency Pricing <span className="ms-5">95%</span>
            </p>
            <PBar num={95} />
          </Col>

          {/* Right side with 2x2 cards */}
          <Col md={7}>
            <ExpectMap />
          </Col>
        </Row>
      </Container>
      
    </div>
  );
}

export default Expect;
