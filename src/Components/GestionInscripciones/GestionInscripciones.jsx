import { useEffect, useMemo, useRef, useState } from 'react';
import { collection, deleteDoc, doc, onSnapshot, serverTimestamp, setDoc, writeBatch } from 'firebase/firestore';
import db from '../../Firebase/config';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Skeleton from '@mui/material/Skeleton';
import Snackbar from '@mui/material/Snackbar';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Tooltip from '@mui/material/Tooltip';
import useMediaQuery from '@mui/material/useMediaQuery';
import { INSCRIPCIONES_EJEMPLO } from '../../utils/ejemplos';
import { fechaRegistro } from '../../utils/fechas';
import { IconoBuscar, IconoEditar, IconoEliminar } from '../../utils/iconos';
import './GestionInscripciones.css';

const COLECCION = 'inscripciones_talleres';

const ORDENES = {
  recientes: { texto: 'Más recientes', fn: (a, b) => (b.creadoEn?.getTime() ?? Infinity) - (a.creadoEn?.getTime() ?? Infinity) },
  antiguas: { texto: 'Más antiguas', fn: (a, b) => (a.creadoEn?.getTime() ?? 0) - (b.creadoEn?.getTime() ?? 0) },
  participante: { texto: 'Participante (A–Z)', fn: (a, b) => a.participante.localeCompare(b.participante, 'es') },
  taller: { texto: 'Taller (A–Z)', fn: (a, b) => a.tallerTitulo.localeCompare(b.tallerTitulo, 'es') },
  instructor: { texto: 'Instructor (A–Z)', fn: (a, b) => a.instructor.localeCompare(b.instructor, 'es') },
};

const normalizar = (t) =>
  String(t ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const formatoTelefono = (t = '') =>
  t.length === 10 ? `${t.slice(0, 3)} ${t.slice(3, 6)} ${t.slice(6)}` : t;

const GestionInscripciones = ({ talleres, onInscripcionesChange, onEditar, idEnEdicion }) => {
  const [inscripciones, setInscripciones] = useState([]);
  const [estado, setEstado] = useState('cargando');
  const [error, setError] = useState('');
  const [intento, setIntento] = useState(0);
  const [nuevos, setNuevos] = useState(() => new Set());
  const vistos = useRef(null);

  const [busqueda, setBusqueda] = useState('');
  const [filtroTaller, setFiltroTaller] = useState('todos');
  const [orden, setOrden] = useState('recientes');

  const [porEliminar, setPorEliminar] = useState(null);
  const [eliminando, setEliminando] = useState(false);
  const [deshacer, setDeshacer] = useState(null);
  const [aviso, setAviso] = useState(null);
  const [cargandoEjemplos, setCargandoEjemplos] = useState(false);

  const esMovil = useMediaQuery('(max-width: 760px)');

  // Suscripción en tiempo real a "inscripciones_talleres"
  useEffect(() => {
    const cancelar = onSnapshot(
      collection(db, COLECCION),
      (snap) => {
        const lista = snap.docs.map((d) => {
          const datos = d.data({ serverTimestamps: 'estimate' });
          return {
            id: d.id,
            tallerTitulo: datos.tallerTitulo ?? '',
            instructor: datos.instructor ?? '',
            participante: datos.participante ?? '',
            programaAcademico: datos.programaAcademico ?? '',
            telefono: datos.telefono ?? '',
            creadoEn: datos.creadoEn?.toDate?.() ?? null,
          };
        });

        // Resalta las filas que llegan después de la primera carga
        if (vistos.current) {
          const recientes = lista.filter((i) => !vistos.current.has(i.id)).map((i) => i.id);
          if (recientes.length) {
            setNuevos(new Set(recientes));
            setTimeout(() => setNuevos(new Set()), 2400);
          }
        }
        vistos.current = new Set(lista.map((i) => i.id));

        setInscripciones(lista);
        setEstado('listo');
        onInscripcionesChange?.(lista);
      },
      (err) => {
        setError(err.code === 'permission-denied'
          ? 'Firestore rechazó la lectura. Revisa las reglas de la colección "inscripciones_talleres".'
          : 'No pudimos cargar las inscripciones. Revisa tu conexión e inténtalo de nuevo.');
        setEstado('error');
      },
    );
    return cancelar;
  }, [intento, onInscripcionesChange]);

  const titulosTaller = useMemo(
    () =>
      [...new Set([...talleres.map((t) => t.titulo), ...inscripciones.map((i) => i.tallerTitulo)].filter(Boolean))].sort(
        (a, b) => a.localeCompare(b, 'es'),
      ),
    [talleres, inscripciones],
  );

  const visibles = useMemo(() => {
    const q = normalizar(busqueda.trim());
    return inscripciones
      .filter((i) => filtroTaller === 'todos' || i.tallerTitulo === filtroTaller)
      .filter((i) => !q || normalizar(`${i.participante} ${i.programaAcademico} ${i.telefono} ${i.tallerTitulo}`).includes(q))
      .sort(ORDENES[orden].fn);
  }, [inscripciones, busqueda, filtroTaller, orden]);

  const confirmarEliminar = async () => {
    const registro = porEliminar;
    setEliminando(true);
    try {
      await deleteDoc(doc(db, COLECCION, registro.id));
      setDeshacer(registro);
    } catch {
      setAviso({ tipo: 'error', texto: 'No se pudo eliminar la inscripción. Inténtalo de nuevo.' });
    } finally {
      setEliminando(false);
      setPorEliminar(null);
    }
  };

  const restaurar = async () => {
    const { id, creadoEn, ...datos } = deshacer;
    setDeshacer(null);
    try {
      await setDoc(doc(db, COLECCION, id), { ...datos, creadoEn: creadoEn ?? serverTimestamp() });
      setAviso({ tipo: 'success', texto: 'Inscripción restaurada.' });
    } catch {
      setAviso({ tipo: 'error', texto: 'No se pudo restaurar la inscripción.' });
    }
  };

  const cargarEjemplos = async () => {
    if (!talleres.length) return;
    setCargandoEjemplos(true);
    try {
      const lote = writeBatch(db);
      INSCRIPCIONES_EJEMPLO.forEach((p, i) => {
        const t = talleres[i % talleres.length];
        lote.set(doc(collection(db, COLECCION)), {
          ...p,
          tallerTitulo: t.titulo,
          instructor: t.instructor,
          creadoEn: serverTimestamp(),
        });
      });
      await lote.commit();
    } catch {
      setAviso({ tipo: 'error', texto: 'No se pudieron guardar las inscripciones de ejemplo.' });
    } finally {
      setCargandoEjemplos(false);
    }
  };

  const acciones = (i) => (
    <div className="gestion__acciones">
      <Tooltip title="Editar">
        <IconButton aria-label={`Editar la inscripción de ${i.participante}`} onClick={() => onEditar(i)}>
          <IconoEditar />
        </IconButton>
      </Tooltip>
      <Tooltip title="Eliminar">
        <IconButton
          aria-label={`Eliminar la inscripción de ${i.participante}`}
          className="gestion__eliminar"
          onClick={() => setPorEliminar(i)}
        >
          <IconoEliminar />
        </IconButton>
      </Tooltip>
    </div>
  );

  const claseFila = (i) =>
    [nuevos.has(i.id) ? 'is-nueva' : '', idEnEdicion === i.id ? 'is-editando' : ''].join(' ').trim();

  return (
    <section id="inscripciones" className="seccion gestion" aria-labelledby="inscripciones-titulo">
      <h2 id="inscripciones-titulo" className="seccion__titulo">
        Inscripciones. <span>Se actualizan en tiempo real.</span>
      </h2>

      {estado === 'listo' && inscripciones.length > 0 && (
        <div className="gestion__herramientas">
          <TextField
            className="gestion__buscar"
            size="small"
            placeholder="Buscar por nombre, carrera o teléfono"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            slotProps={{
              htmlInput: { 'aria-label': 'Buscar inscripciones' },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <IconoBuscar width={18} height={18} />
                  </InputAdornment>
                ),
              },
            }}
          />
          <TextField select size="small" label="Taller" value={filtroTaller} onChange={(e) => setFiltroTaller(e.target.value)} className="gestion__select">
            <MenuItem value="todos">Todos</MenuItem>
            {titulosTaller.map((t) => (
              <MenuItem key={t} value={t}>{t}</MenuItem>
            ))}
          </TextField>
          <TextField select size="small" label="Ordenar por" value={orden} onChange={(e) => setOrden(e.target.value)} className="gestion__select">
            {Object.entries(ORDENES).map(([id, o]) => (
              <MenuItem key={id} value={id}>{o.texto}</MenuItem>
            ))}
          </TextField>
        </div>
      )}

      {estado === 'listo' && inscripciones.length > 0 && (
        <p className="gestion__resumen" aria-live="polite">
          {visibles.length === inscripciones.length
            ? `${inscripciones.length} ${inscripciones.length === 1 ? 'inscripción' : 'inscripciones'}`
            : `${visibles.length} de ${inscripciones.length} inscripciones`}
          <span className="gestion__vivo">En vivo</span>
        </p>
      )}

      {estado === 'cargando' && (
        <div className="gestion__lista" aria-busy="true" aria-label="Cargando inscripciones">
          {[0, 1, 2, 3].map((n) => (
            <div key={n} className="gestion__esqueleto">
              <Skeleton variant="text" width="30%" />
              <Skeleton variant="text" width="22%" />
              <Skeleton variant="text" width="16%" />
            </div>
          ))}
        </div>
      )}

      {estado === 'error' && (
        <Alert
          severity="error"
          className="gestion__error"
          action={
            <Button color="inherit" size="small" onClick={() => { setEstado('cargando'); setIntento((n) => n + 1); }}>
              Reintentar
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {estado === 'listo' && inscripciones.length === 0 && (
        <div className="vacio">
          <h3>Aún no hay inscripciones.</h3>
          <p>
            Cuando alguien diligencie la ficha, su inscripción aparecerá aquí al instante.
            {talleres.length === 0 && ' Para cargar inscripciones de ejemplo primero debe haber talleres.'}
          </p>
          <div className="gestion__vacio-acciones">
            <Button variant="contained" onClick={cargarEjemplos} disabled={cargandoEjemplos || talleres.length === 0}>
              {cargandoEjemplos ? 'Cargando…' : 'Cargar inscripciones de ejemplo'}
            </Button>
            <a className="enlace-flecha" href="#inscripcion">Inscribirme</a>
          </div>
        </div>
      )}

      {estado === 'listo' && inscripciones.length > 0 && visibles.length === 0 && (
        <div className="vacio">
          <h3>Sin resultados.</h3>
          <p>Ninguna inscripción coincide con la búsqueda o el taller elegido.</p>
          <Button variant="outlined" onClick={() => { setBusqueda(''); setFiltroTaller('todos'); }}>
            Ver todas
          </Button>
        </div>
      )}

      {estado === 'listo' && visibles.length > 0 && !esMovil && (
        <div className="gestion__tabla">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Participante</TableCell>
                <TableCell>Taller</TableCell>
                <TableCell>Teléfono</TableCell>
                <TableCell>Registro</TableCell>
                <TableCell align="right"><span className="visualmente-oculto">Acciones</span></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {visibles.map((i) => (
                <TableRow key={i.id} className={claseFila(i)}>
                  <TableCell>
                    <strong className="gestion__nombre">{i.participante}</strong>
                    <span className="gestion__secundario">{i.programaAcademico}</span>
                  </TableCell>
                  <TableCell>
                    <span className="gestion__taller">{i.tallerTitulo}</span>
                    <span className="gestion__secundario">{i.instructor}</span>
                  </TableCell>
                  <TableCell className="gestion__numero">{formatoTelefono(i.telefono)}</TableCell>
                  <TableCell className="gestion__fecha">{fechaRegistro(i.creadoEn)}</TableCell>
                  <TableCell align="right">{acciones(i)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {estado === 'listo' && visibles.length > 0 && esMovil && (
        <ul className="gestion__lista">
          {visibles.map((i) => (
            <li key={i.id} className={`gestion__item ${claseFila(i)}`}>
              <div>
                <strong className="gestion__nombre">{i.participante}</strong>
                <span className="gestion__secundario">{i.programaAcademico}</span>
                <span className="gestion__taller">{i.tallerTitulo}</span>
                <span className="gestion__secundario">
                  {formatoTelefono(i.telefono)} · {fechaRegistro(i.creadoEn)}
                </span>
              </div>
              {acciones(i)}
            </li>
          ))}
        </ul>
      )}

      <Dialog open={Boolean(porEliminar)} onClose={() => !eliminando && setPorEliminar(null)} aria-labelledby="eliminar-titulo">
        <DialogTitle id="eliminar-titulo" className="gestion__dialogo-titulo">¿Eliminar esta inscripción?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Se borrará la inscripción de <strong>{porEliminar?.participante}</strong> en {porEliminar?.tallerTitulo}. Podrás
            deshacerlo durante unos segundos.
          </DialogContentText>
        </DialogContent>
        <DialogActions className="gestion__dialogo-acciones">
          <Button onClick={() => setPorEliminar(null)} disabled={eliminando}>Cancelar</Button>
          <Button variant="contained" color="error" onClick={confirmarEliminar} disabled={eliminando}>
            {eliminando ? 'Eliminando…' : 'Eliminar'}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(deshacer)}
        autoHideDuration={6000}
        onClose={(_, motivo) => motivo !== 'clickaway' && setDeshacer(null)}
        message="Inscripción eliminada."
        action={<Button color="inherit" size="small" onClick={restaurar} className="gestion__deshacer">Deshacer</Button>}
      />

      <Snackbar open={Boolean(aviso)} autoHideDuration={4000} onClose={() => setAviso(null)}>
        {aviso ? (
          <Alert severity={aviso.tipo} variant="filled" onClose={() => setAviso(null)}>
            {aviso.texto}
          </Alert>
        ) : <span />}
      </Snackbar>
    </section>
  );
};

export default GestionInscripciones;
