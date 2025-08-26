import { Card, Button, Col } from "react-bootstrap";

function Noticia() {
  return (
    <Col md={4} className="mb-4">
      <Card>
        <Card.Img
          variant="top"
          src="https://via.placeholder.com/150"
          alt="Imagen noticia"
        />
        <Card.Body>
          <Card.Title>Título noticia</Card.Title>
          <Card.Text>
            Descripción breve de la noticia que viene de la API...
          </Card.Text>
          <Button
            variant="primary"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver noticia completa
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default Noticia;
