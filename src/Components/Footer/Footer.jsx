import './Footer.css';

const anio = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__contenido">
        <p className="footer__aviso">
          Bienestar U es un proyecto académico no oficial, desarrollado para la asignatura de Programación Web. No está
          afiliado, patrocinado ni avalado por la Universidad de la Amazonia ni por su oficina de Bienestar Universitario.
          Los talleres e inscripciones que aparecen aquí se leen y se guardan en una base de datos de Firebase Firestore
          creada para el proyecto.
        </p>

        <div className="footer__fila">
          <nav aria-label="Secciones" className="footer__nav">
            <a href="#talleres">Talleres</a>
            <a href="#inscripcion">Inscripción</a>
            <a href="#inscripciones">Inscripciones</a>
          </nav>
          <p>
            Bienestar U · Universidad de la Amazonia, Florencia, Caquetá · {anio}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
