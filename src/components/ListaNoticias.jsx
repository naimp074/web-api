import Noticia from "./Noticias";
import { Row } from "react-bootstrap";

const ListaNoticias = ({ noticias }) => {
  if (!noticias || noticias.length === 0) {
    return <p className="text-center">No se encontraron noticias.</p>;
  }

  return (
    <Row xs={1} md={2} lg={3} className="g-4">
      {noticias.map((noticia, index) => (
        <Noticia key={index} noticia={noticia} />
      ))}
    </Row>
  );
};

export default ListaNoticias;
