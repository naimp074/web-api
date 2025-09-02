import { Card, Button, Col } from "react-bootstrap";

const Noticia = ({ noticia }) => {
  const { title, description, url, urlToImage, source } = noticia;

  return (
    <Col>
      <Card className="h-100 shadow-sm">
        {urlToImage && (
          <Card.Img variant="top" src={urlToImage} alt={title} />
        )}
        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Card.Text>{description}</Card.Text>
          <Button
            variant="primary"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Leer más en {source.name}
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default Noticia;
