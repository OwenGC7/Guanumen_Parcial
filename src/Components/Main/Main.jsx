import { useCallback, useMemo, useState } from 'react';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import CatalogoTalleres from '../CatalogoTalleres/CatalogoTalleres';
import FichaInscripcion from '../FichaInscripcion/FichaInscripcion';
import GestionInscripciones from '../GestionInscripciones/GestionInscripciones';
import { fechaDeHoy } from '../../utils/fechas';
import './Main.css';

const irA = (id, campo) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (campo) setTimeout(() => document.getElementById(campo)?.focus({ preventScroll: true }), 550);
};

const Main = () => {
  // Estado compartido: los componentes se comunican a través de Main con props
  const [talleres, setTalleres] = useState(null);
  const [inscripciones, setInscripciones] = useState([]);
  const [tallerSeleccionadoId, setTallerSeleccionadoId] = useState(null);
  const [inscripcionEnEdicion, setInscripcionEnEdicion] = useState(null);

  const inscritosPorTaller = useMemo(() => {
    const conteo = {};
    inscripciones.forEach((i) => {
      const clave = (i.tallerTitulo || '').trim().toLowerCase();
      conteo[clave] = (conteo[clave] || 0) + 1;
    });
    return conteo;
  }, [inscripciones]);

  const inscribirseEn = useCallback((taller) => {
    setInscripcionEnEdicion(null);
    setTallerSeleccionadoId(taller.id);
    irA('inscripcion', 'campo-participante');
  }, []);

  const editarInscripcion = useCallback(
    (inscripcion) => {
      const titulo = (inscripcion.tallerTitulo || '').trim().toLowerCase();
      const taller = (talleres ?? []).find((t) => t.titulo.trim().toLowerCase() === titulo);
      setTallerSeleccionadoId(taller?.id ?? null);
      setInscripcionEnEdicion(inscripcion);
      irA('inscripcion', 'campo-participante');
    },
    [talleres],
  );

  const hoy = fechaDeHoy();
  const totalTalleres = talleres?.length ?? null;

  return (
    <main className="main">
      <section id="inicio" className="portada" aria-labelledby="portada-titulo">
        <h1 id="portada-titulo" className="portada__titulo">
          <span style={{ '--i': 0 }}>Inscripciones</span> <span style={{ '--i': 1 }}>abiertas.</span>
        </h1>
        <p className="portada__bajada">
          Elige un taller de Bienestar Universitario, revisa su horario y aparta tu cupo en menos de un minuto.
        </p>
        <p className="portada__vigencia" aria-live="polite">
          <span>{hoy}</span>
          <span aria-hidden="true" className="portada__punto" />
          {totalTalleres === null ? (
            <Skeleton variant="text" width={150} sx={{ display: 'inline-block', fontSize: 17 }} />
          ) : (
            <span>
              {totalTalleres === 0
                ? 'Aún no hay talleres publicados'
                : `${totalTalleres} ${totalTalleres === 1 ? 'taller disponible' : 'talleres disponibles'}`}
            </span>
          )}
        </p>
        <div className="portada__acciones">
          <Button variant="contained" size="large" href="#inscripcion">
            Inscribirme
          </Button>
          <a className="enlace-flecha" href="#talleres">
            Ver talleres
          </a>
        </div>
      </section>

      <CatalogoTalleres
        inscritosPorTaller={inscritosPorTaller}
        onTalleresChange={setTalleres}
        onInscribirse={inscribirseEn}
        tallerSeleccionadoId={tallerSeleccionadoId}
      />

      <FichaInscripcion
        talleres={talleres ?? []}
        cargandoTalleres={talleres === null}
        inscripciones={inscripciones}
        tallerSeleccionadoId={tallerSeleccionadoId}
        onTallerChange={setTallerSeleccionadoId}
        inscripcionEnEdicion={inscripcionEnEdicion}
        onFinEdicion={() => setInscripcionEnEdicion(null)}
        onVerInscripciones={() => irA('inscripciones')}
      />

      <GestionInscripciones
        talleres={talleres ?? []}
        onInscripcionesChange={setInscripciones}
        onEditar={editarInscripcion}
        idEnEdicion={inscripcionEnEdicion?.id}
      />
    </main>
  );
};

export default Main;
