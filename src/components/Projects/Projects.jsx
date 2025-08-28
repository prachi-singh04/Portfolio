import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import virasatImg from "../../assets/projects/VirasatVerse.jpg"; // Add image paths accordingly
import wanderlustImg from "../../assets/projects/Wanderlust (2).png";
import weatherwiseImg from "../../assets/projects/WeatherWise (2).png";
import legalaideImg from "../../assets/projects/LegalAide.png"
import StarryBackground from "../StarryBackground/StarryBackground";

function Projects() {
  return (
    <Container fluid className="project-section">
      <StarryBackground />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={virasatImg}
              isBlog={false}
              title="Virasat Verse"
              description="A heritage preservation website built with the MERN stack, offering hotel recommendations, 3D heritage site views, a virtual marketplace (Rangriti Bazaar), tour budget calculator, and tour guide connectivity, designed to promote culture with an engaging digital experience."
              ghLink="https://github.com/prachi-singh04/Virasat-Verse"
              demoLink="https://drive.google.com/file/d/1AyduSko39_A-Xpy5MYMJkvGU4dVAFQ_4/view?usp=drive_link"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={wanderlustImg}
              isBlog={false}
              title="Wanderlust"
              description="A hotel booking platform with real-time map integration, secure authentication, and seamless booking management. Developed using modern full-stack technologies with a responsive, mobile-friendly design, enhancing overall user experience across devices."
              ghLink="https://github.com/prachi-singh04/Wanderlust"
              demoLink="https://wanderlust-webs-84qr.onrender.com"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={legalaideImg}
              isBlog={false}
              title="LegalAide"
              description="A legal services platform enabling lawyer discovery, appointment scheduling, and review management. Built using full-stack technologies with secure authentication and dynamic database integration, featuring a responsive, user-friendly design."
              ghLink="https://github.com/prachi-singh04/LegalAide"
              demoLink="https://github.com/prachi-singh04/LegalAide" // Use your actual demo link here
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={weatherwiseImg}
              isBlog={false}
              title="WeatherWise"
              description="A React-based weather application that provides real-time weather updates and forecasts, with a clean, intuitive interface for easy navigation."
              ghLink="https://github.com/prachi-singh04/Weather-App"
              demoLink="https://weather-wise-theta-five.vercel.app/" // Use your actual demo link here
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
