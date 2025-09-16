import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import FaqAccord from './FaqAccord'

function Faqs(props) {
  return (
    <div style={{ backgroundColor: "#A44730", padding: "40px 0", marginTop:"20px"}}>    
      <Container>
        <Row >
          <Col md={6}>
          <div>
          <h3 style={{ color: "white", marginBottom:"30px"}}>
          <span>
            <img src={props.img} alt="faq icon" className="me-2" />
            {props.faqTitle}
          </span>
          </h3>
          </div>
            <FaqAccord />
          </Col>
          <Col md={6}>
          <img
            src={props.img2}
            alt="faq illustration"
            className="img-fluid"
            style={{ marginTop: "20px", marginLeft:"118px"}}
          />
        </Col>
                </Row>
              </Container>
            </div>
  )
}

export default Faqs




