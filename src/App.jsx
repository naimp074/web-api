import Titulo from "./components/Titulo";
import Formulario from "./components/Formulario";
import ListaNoticias from "./components/ListaNoticias";
import { Container } from "react-bootstrap";

function App() {
  return (
    <Container className="py-4">
      <Titulo />
      <Formulario />
      <ListaNoticias />
    </Container>
  );
}

export default App;
