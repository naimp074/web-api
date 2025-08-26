import { Form, Container } from "react-bootstrap";

function Formulario() {
  return (
    <Container className="mb-4">
      <Form>
        <Form.Group controlId="categoria">
          <Form.Label>Buscar por categoría:</Form.Label>
          <Form.Select>
            <option value="general">General</option>
            <option value="business">Negocios</option>
            <option value="entertainment">Entretenimiento</option>
            <option value="health">Salud</option>
            <option value="science">Ciencia</option>
            <option value="sports">Deportes</option>
            <option value="technology">Tecnología</option>
          </Form.Select>
        </Form.Group>
      </Form>
    </Container>
  );
}

export default Formulario;
