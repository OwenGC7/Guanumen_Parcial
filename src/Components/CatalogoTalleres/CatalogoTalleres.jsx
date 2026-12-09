import { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot, writeBatch, doc } from 'firebase/firestore';
import db from '../../Firebase/config';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Skeleton from '@mui/material/Skeleton';
import TextField from '@mui/material/TextField';
import useMediaQuery from '@mui/material/useMediaQuery';
import SemanaHorario from './SemanaHorario';
import { DIAS, JORNADAS, diasDelHorario, horaDeInicio, jornadaDelHorario } from '../../utils/horario';
import { TALLERES_EJEMPLO } from '../../utils/ejemplos';
import { IconoBuscar, IconoCerrar, IconoCheck, IconoPersona, IconoReloj } from '../../utils/iconos';
import './CatalogoTalleres.css';

const ORDENES = {
  'titulo-asc': { texto: 'Título (A–Z)', fn: (a, b) => a.titulo.localeCompare(b.titulo, 'es') },
  'titulo-desc': { texto: 'Título (Z–A)', fn: (a, b) => b.titulo.localeCompare(a.titulo, 'es') },
  instructor: { texto: 'Instructor (A–Z)', fn: (a, b) => a.instructor.localeCompare(b.instructor, 'es') },
  hora: { texto: 'Hora de inicio', fn: (a, b) => (a.hora ?? 99) - (b.hora ?? 99) },
};

const normalizar = (t) =>
  String(t ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const CatalogoTalleres = ({ inscritosPorTaller, onTalleresChange, onInscribirse, tallerSeleccionadoId }) => {
  const [talleres, setTalleres] = useState([]);
  const [estado, setEstado] = useState('cargando'); // cargando | listo | error
  const [error, setError] = useState('');
  const [intento, setIntento] = useState(0);
  const [cargandoEjemplos, setCargandoEjemplos] = useState(false);

  const [busqueda, setBusqueda] = useState('');
  const [jornada, setJornada] = useState('Todas');
  const [dia, setDia] = useState('todos');
  const [instructor, setInstructor] = useState('todos');
  const [orden, setOrden] = useState('titulo-asc');
  const [detalle, setDetalle] = useState(null);

  const esMovil = useMediaQuery('(max-width: 700px)');

  // Suscripción en tiempo real a la colección "talleres"
  useEffect(() => {
    const cancelar = onSnapshot(
      collection(db, 'talleres'),
      (snap) => {
        const lista = snap.docs.map((d) => {
          const datos = d.data();
          const horario = datos.Horario ?? datos.horario ?? '';
          return {
            id: d.id,
            titulo: datos.titulo ?? 'Taller sin título',
            instructor: datos.instructor ?? 'Instructor por confirmar',
            Horario: horario,
            hora: horaDeInicio(horario),
            jornada: jornadaDelHorario(horario),
            dias: diasDelHorario(horario),
          };
        });
        setTalleres(lista);
        setEstado('listo');
        onTalleresChange?.(lista);
      },
      (err) => {
        setError(err.code === 'permission-denied'
          ? 'Firestore rechazó la lectura. Revisa las reglas de seguridad de la colección "talleres".'
          : 'No pudimos conectar con la base de datos. Revisa tu conexión e inténtalo de nuevo.');
        setEstado('error');
      },
    );
    return cancelar;
  }, [intento, onTalleresChange]);

  // Opciones de filtro: solo las que existen en los datos
  const instructores = useMemo(
    () => [...new Set(talleres.map((t) => t.instructor))].sort((a, b) => a.localeCompare(b, 'es')),
    [talleres],
  );
  const jornadasPresentes = JORNADAS.filter((j) => talleres.some((t) => t.jornada === j));
  const diasPresentes = DIAS.filter((d) => talleres.some((t) => t.dias.has(d.id)));

  const visibles = useMemo(() => {
    const q = normalizar(busqueda.trim());
    return talleres
      .filter((t) => !q || normalizar(`${t.titulo} ${t.instructor} ${t.Horario}`).includes(q))
      .filter((t) => jornada === 'Todas' || t.jornada === jornada)
      .filter((t) => dia === 'todos' || t.dias.has(dia))
      .filter((t) => instructor === 'todos' || t.instructor === instructor)
      .sort(ORDENES[orden].fn);
  }, [talleres, busqueda, jornada, dia, instructor, orden]);

  const hayFiltros = busqueda || jornada !== 'Todas' || dia !== 'todos' || instructor !== 'todos';
  const limpiar = () => {
    setBusqueda('');
    setJornada('Todas');
    setDia('todos');
    setInstructor('todos');
  };

  const cargarEjemplos = async () => {
    setCargandoEjemplos(true);
    try {
      const lote = writeBatch(db);
      TALLERES_EJEMPLO.forEach((t) => lote.set(doc(collection(db, 'talleres')), t));
      await lote.commit();
    } catch {
      setError('No se pudieron guardar los talleres de ejemplo. Revisa las reglas de Firestore.');
      setEstado('error');
    } finally {
      setCargandoEjemplos(false);
    }
  };

  const inscritos = (t) => inscritosPorTaller?.[t.titulo.trim().toLowerCase()] ?? 0;
  const tallerDetalle = detalle ? talleres.find((t) => t.id === detalle) : null;

  return (
    <section id="talleres" className="seccion catalogo" aria-labelledby="talleres-titulo">
      <h2 id="talleres-titulo" className="seccion__titulo">
        Talleres. <span>Encuentra el que va contigo.</span>
      </h2>

      {estado === 'listo' && talleres.length > 0 && (
        <div className="catalogo__herramientas">
          <div className="catalogo__fila">
            <TextField
              className="catalogo__buscar"
              placeholder="Buscar por taller, instructor u horario"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              size="small"
              slotProps={{
                htmlInput: { 'aria-label': 'Buscar talleres' },
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <IconoBuscar width={18} height={18} />
                    </InputAdornment>
                  ),
                },
              }}
            />
            <TextField
              select
              size="small"
              label="Instructor"
              value={instructor}
              onChange={(e) => setInstructor(e.target.value)}
              className="catalogo__select"
            >
              <MenuItem value="todos">Todos</MenuItem>
              {instructores.map((n) => (
                <MenuItem key={n} value={n}>{n}</MenuItem>
              ))}
            </TextField>
            <TextField
              select
              size="small"
              label="Ordenar por"
              value={orden}
              onChange={(e) => setOrden(e.target.value)}
              className="catalogo__select"
            >
              {Object.entries(ORDENES).map(([id, o]) => (
                <MenuItem key={id} value={id}>{o.texto}</MenuItem>
              ))}
            </TextField>
          </div>

          <div className="catalogo__fila catalogo__fila--chips">
            {jornadasPresentes.length > 0 && (
              <div className="catalogo__grupo" role="group" aria-label="Jornada">
                {['Todas', ...jornadasPresentes].map((j) => (
                  <Chip
                    key={j}
                    label={j}
                    clickable
                    color={jornada === j ? 'primary' : 'default'}
                    variant={jornada === j ? 'filled' : 'outlined'}
                    aria-pressed={jornada === j}
                    onClick={() => setJornada(j)}
                  />
                ))}
              </div>
            )}
            {diasPresentes.length > 0 && (
              <div className="catalogo__grupo" role="group" aria-label="Día">
                {diasPresentes.map((d) => (
                  <Chip
                    key={d.id}
                    label={d.nombre}
                    clickable
                    color={dia === d.id ? 'primary' : 'default'}
                    variant={dia === d.id ? 'filled' : 'outlined'}
                    aria-pressed={dia === d.id}
                    onClick={() => setDia(dia === d.id ? 'todos' : d.id)}
                  />
                ))}
              </div>
            )}
          </div>

          <p className="catalogo__resumen" aria-live="polite">
            {visibles.length === talleres.length
              ? `${talleres.length} ${talleres.length === 1 ? 'taller' : 'talleres'}`
              : `${visibles.length} de ${talleres.length} talleres`}
            {hayFiltros && (
              <button type="button" className="enlace-flecha" onClick={limpiar}>
                Limpiar filtros
              </button>
            )}
          </p>
        </div>
      )}

      {estado === 'cargando' && (
        <div className="catalogo__rejilla" aria-busy="true" aria-label="Cargando talleres">
          {[0, 1, 2].map((i) => (
            <div key={i} className="mosaico mosaico--esqueleto">
              <Skeleton variant="rounded" width={168} height={26} />
              <Skeleton variant="text" sx={{ fontSize: 30, mt: 3 }} width="80%" />
              <Skeleton variant="text" width="55%" />
              <Skeleton variant="text" width="65%" />
            </div>
          ))}
        </div>
      )}

      {estado === 'error' && (
        <Alert
          severity="error"
          className="catalogo__error"
          action={
            <Button color="inherit" size="small" onClick={() => { setEstado('cargando'); setIntento((n) => n + 1); }}>
              Reintentar
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {estado === 'listo' && talleres.length === 0 && (
        <div className="vacio">
          <h3>Todavía no hay talleres publicados.</h3>
          <p>
            La colección <code>talleres</code> está vacía en Firestore. Puedes crearlos desde la consola de Firebase o
            cargar cuatro talleres de ejemplo para probar la aplicación.
          </p>
          <Button variant="contained" onClick={cargarEjemplos} disabled={cargandoEjemplos}>
            {cargandoEjemplos ? 'Cargando…' : 'Cargar talleres de ejemplo'}
          </Button>
        </div>
      )}

      {estado === 'listo' && talleres.length > 0 && visibles.length === 0 && (
        <div className="vacio">
          <h3>Ningún taller coincide.</h3>
          <p>Prueba con otra palabra o quita alguno de los filtros.</p>
          <Button variant="outlined" onClick={limpiar}>Limpiar filtros</Button>
        </div>
      )}

      {estado === 'listo' && visibles.length > 0 && (
        <ul className="catalogo__rejilla">
          {visibles.map((t, i) => (
            <li
              key={t.id}
              className={`mosaico ${tallerSeleccionadoId === t.id ? 'is-seleccionado' : ''}`}
              style={{ '--i': i }}
            >
              <SemanaHorario horario={t.Horario} />
              <h3 className="mosaico__titulo">{t.titulo}</h3>
              <p className="mosaico__instructor">con {t.instructor}</p>
              <p className="mosaico__horario">
                <IconoReloj width={16} height={16} />
                {t.Horario || 'Horario por confirmar'}
              </p>
              <p className="mosaico__inscritos">
                {inscritos(t) === 0
                  ? 'Sin inscripciones todavía'
                  : `${inscritos(t)} ${inscritos(t) === 1 ? 'persona inscrita' : 'personas inscritas'}`}
              </p>
              <div className="mosaico__acciones">
                <Button
                  variant={tallerSeleccionadoId === t.id ? 'outlined' : 'contained'}
                  size="small"
                  aria-pressed={tallerSeleccionadoId === t.id}
                  startIcon={tallerSeleccionadoId === t.id ? <IconoCheck width={16} height={16} /> : null}
                  onClick={() => onInscribirse(t)}
                >
                  {tallerSeleccionadoId === t.id ? 'Seleccionado' : 'Inscribirme'}
                </Button>
                <button type="button" className="enlace-flecha" onClick={() => setDetalle(t.id)}>
                  Ver ficha<span className="visualmente-oculto"> de {t.titulo}</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Drawer
        anchor={esMovil ? 'bottom' : 'right'}
        open={Boolean(tallerDetalle)}
        onClose={() => setDetalle(null)}
        slotProps={{ paper: { className: `detalle ${esMovil ? 'detalle--hoja' : ''}` } }}
      >
        {tallerDetalle && (
          <article aria-labelledby="detalle-titulo">
            <IconButton className="detalle__cerrar" aria-label="Cerrar ficha" onClick={() => setDetalle(null)}>
              <IconoCerrar />
            </IconButton>
            <h2 id="detalle-titulo" className="detalle__titulo">{tallerDetalle.titulo}</h2>
            <SemanaHorario horario={tallerDetalle.Horario} grande />
            <dl className="detalle__datos">
              <div>
                <dt><IconoPersona width={18} height={18} /> Instructor</dt>
                <dd>{tallerDetalle.instructor}</dd>
              </div>
              <div>
                <dt><IconoReloj width={18} height={18} /> Horario</dt>
                <dd>{tallerDetalle.Horario || 'Por confirmar'}</dd>
              </div>
              <div>
                <dt>Jornada</dt>
                <dd>{tallerDetalle.jornada ?? 'Sin definir'}</dd>
              </div>
              <div>
                <dt>Inscripciones registradas</dt>
                <dd className="detalle__numero">{inscritos(tallerDetalle)}</dd>
              </div>
            </dl>
            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={() => {
                onInscribirse(tallerDetalle);
                setDetalle(null);
              }}
            >
              Inscribirme en este taller
            </Button>
          </article>
        )}
      </Drawer>
    </section>
  );
};

export default CatalogoTalleres;
