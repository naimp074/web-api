import { useEffect, useState } from "react";
import { PacmanLoader } from "react-spinners";
import "bootstrap/dist/css/bootstrap.min.css";
import Titulo from "./components/Titulo";
import Formulario from "./components/Formulario";
import ListaNoticias from "./components/ListaNoticias";

function App() {
  const [categoria, setCategoria] = useState("technology");
  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(false);

  // Tomamos la API key del archivo .env.local
  const API_KEY = import.meta.env.VITE_API_KEY;

  useEffect(() => {
    consultaAPI();
  }, [categoria]);

  const consultaAPI = async () => {
    try {
      setLoading(true);
      const url = `https://newsapi.org/v2/top-headlines?country=us&category=${categoria}&apiKey=${API_KEY}`;
      console.log("URL de la API:", url);

      const respuesta = await fetch(url);

      if (!respuesta.ok) {
        throw new Error(`Error en la API: ${respuesta.status}`);
      }

      const datos = await respuesta.json();
      console.log("Respuesta de la API:", datos);

      setNoticias(datos.articles || []);
    } catch (error) {
      console.error("Error al consultar la API:", error.message);
      setNoticias([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container my-4">
      <Titulo />
      <Formulario setCategoria={setCategoria} />

      {loading ? (
        <div className="d-flex justify-content-center mt-3">
          <PacmanLoader color="#007bff" size={50} />
        </div>
      ) : (
        <ListaNoticias noticias={noticias} />
      )}
    </main>
  );
}

export default App;
