import { Form } from "react-bootstrap";

const Formulario = ({ setCategoria }) => {
  const categorias = [
    "general",
    "business",
    "entertainment",
    "health",
    "science",
    "sports",
    "technology",
  ];

  return (
    <Form className="mb-4">
      <Form.Group>
        <Form.Label className="fw-bold">Selecciona una categoría</Form.Label>
        <Form.Select onChange={(e) => setCategoria(e.target.value)}>
          {categorias.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </Form.Select>
      </Form.Group>
    </Form>
  );
};

export default Formulario;
