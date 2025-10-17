// src/App.js
import React from "react";
import { Card, Container } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

function App() {
  const firstName = "Aboubacar"; // Mets ton prénom ici (ou laisse vide "" pour tester la condition)

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ width: "22rem", textAlign: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        <Card.Body>
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h3>
          Bonjour {firstName ? firstName + " !" : "!"}
        </h3>
        {firstName && (
          <img
            src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExN3c1a3d5YTRxcncwc3Vnbm1pbjhmb2dudm9icWx6NWhvZzJ3czB1dCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/MDJ9IbxxvDUQM/giphy.gif"
            alt="salut"
            style={{ width: "100px", marginTop: "10px" }}
          />
        )}
      </div>
    </Container>
  );
}

export default App;