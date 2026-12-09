import { useState } from 'react';
import { addDoc, collection, doc, serverTimestamp, updateDoc } from 'firebase/firestore';
import db from '../../Firebase/config';
import Alert from '@mui/material/Alert';
import Autocomplete from '@mui/material/Autocomplete';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import TextField from '@mui/material/TextField';
import SemanaHorario from '../CatalogoTalleres/SemanaHorario';
import { IconoCheck } from '../../utils/iconos';
import './FichaInscripcion.css';

const VACIO = { participante: '', programaAcademico: '', telefono: '' };
const normalizar = (t) =>
  String(t ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');

function validar(valores, taller) {
  const errores = {};
  if (!taller) errores.taller = 'Elige el taller en el que te quieres inscribir.';
  const nombre = valores.participante.trim();
  if (!nombre) errores.participante = 'Escribe tu nombre completo.';
  else if (nombre.split(/\s+/).length < 2) errores.participante = 'Escribe al menos un nombre y un apellido.';
  else if (/\d/.test(nombre)) errores.participante = 'El nombre no debe llevar números.';
  if (valores.programaAcademico.trim().length < 3) errores.programaAcademico = 'Escribe la carrera que estudias.';
  const digitos = valores.telefono.replace(/\D/g, '');
  if (!digitos) errores.telefono = 'Escribe un número de contacto.';
  else if (digitos.length < 7 || digitos.length > 10) errores.telefono = 'El teléfono debe tener entre 7 y 10 dígitos.';
  return errores;
}

// Formulario interno: se vuelve a montar (key) al cambiar entre crear y editar
const Formulario = ({
  talleres,
  cargandoTalleres,
  inscripciones,
  taller,
  onTallerChange,
  edicion,
  onFinEdicion,
  onGuardado,
}) => {
  const [valores, setValores] = useState(
    edicion
      ? { participante: edicion.participante ?? '', programaAcademico: edicion.programaAcademico ?? '', telefono: edicion.telefono ?? '' }
      : VACIO,
  );
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [errorServidor, setErrorServidor] = useState('');

  const cambiar = (campo) => (e) => {
    const valor = campo === 'telefono' ? e.target.value.replace(/[^\d\s]/g, '') : e.target.value;
    const nuevos = { ...valores, [campo]: valor };
    setValores(nuevos);
    if (enviado) setErrores(validar(nuevos, taller));
  };

  const enviar = async (e) => {
    e.preventDefault();
    setEnviado(true);
    setErrorServidor('');
    const encontrados = validar(valores, taller);
    setErrores(encontrados);
    if (Object.keys(encontrados).length) {
      document.querySelector('.ficha [aria-invalid="true"]')?.focus();
      return;
    }

    const duplicada = inscripciones.some(
      (i) =>
        i.id !== edicion?.id &&
        normalizar(i.participante) === normalizar(valores.participante) &&
        normalizar(i.tallerTitulo) === normalizar(taller.titulo),
    );
    if (duplicada) {
      setErrorServidor(`${valores.participante.trim()} ya tiene una inscripción en ${taller.titulo}.`);
      return;
    }

    const datos = {
      tallerTitulo: taller.titulo,
      instructor: taller.instructor,
      participante: valores.participante.trim().replace(/\s+/g, ' '),
      programaAcademico: valores.programaAcademico.trim().replace(/\s+/g, ' '),
      telefono: valores.telefono.replace(/\D/g, ''),
    };

    setGuardando(true);
    try {
      if (edicion) {
        await updateDoc(doc(db, 'inscripciones_talleres', edicion.id), { ...datos, actualizadoEn: serverTimestamp() });
      } else {
        await addDoc(collection(db, 'inscripciones_talleres'), { ...datos, creadoEn: serverTimestamp() });
      }
      onGuardado(datos, Boolean(edicion));
    } catch (err) {
      setErrorServidor(
        err.code === 'permission-denied'
          ? 'Firestore no permitió guardar. Revisa las reglas de la colección "inscripciones_talleres".'
          : 'No se pudo guardar la inscripción. Revisa tu conexión e inténtalo otra vez.',
      );
    } finally {
      setGuardando(false);
    }
  };

  return (
    <form className="ficha__formulario" onSubmit={enviar} noValidate>
      {edicion && (
        <div className="ficha__edicion" role="status">
          <p>
            Editando la inscripción de <strong>{edicion.participante}</strong>
          </p>
          <button type="button" className="enlace-flecha" onClick={onFinEdicion}>
            Cancelar edición
          </button>
        </div>
      )}

      <Autocomplete
        options={talleres}
        loading={cargandoTalleres}
        value={taller}
        onChange={(_, nuevo) => {
          onTallerChange(nuevo?.id ?? null);
          if (enviado) setErrores(validar(valores, nuevo));
        }}
        getOptionLabel={(t) => t.titulo}
        isOptionEqualToValue={(a, b) => a.id === b.id}
        noOptionsText="No hay talleres con ese nombre"
        loadingText="Cargando talleres…"
        renderOption={({ key, ...props }, t) => (
          <li key={key} {...props}>
            <span className="ficha__opcion">
              <strong>{t.titulo}</strong>
              <span>{t.instructor} · {t.Horario}</span>
            </span>
          </li>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            id="campo-taller"
            label="Taller"
            required
            error={Boolean(errores.taller)}
            helperText={errores.taller || (edicion && !taller ? `El taller original (${edicion.tallerTitulo}) ya no está publicado.` : ' ')}
          />
        )}
      />

      <TextField
        label="Instructor"
        value={taller?.instructor ?? ''}
        placeholder="Se completa al elegir el taller"
        slotProps={{ input: { readOnly: true }, inputLabel: { shrink: true } }}
        helperText="Lo asigna Bienestar para cada taller."
        className="ficha__solo-lectura"
      />

      <TextField
        id="campo-participante"
        label="Nombre completo"
        autoComplete="name"
        required
        value={valores.participante}
        onChange={cambiar('participante')}
        error={Boolean(errores.participante)}
        helperText={errores.participante || ' '}
      />

      <div className="ficha__par">
        <TextField
          label="Carrera (programa académico)"
          required
          value={valores.programaAcademico}
          onChange={cambiar('programaAcademico')}
          error={Boolean(errores.programaAcademico)}
          helperText={errores.programaAcademico || 'Por ejemplo, Ingeniería de Sistemas.'}
        />
        <TextField
          label="Teléfono"
          type="tel"
          autoComplete="tel"
          required
          value={valores.telefono}
          onChange={cambiar('telefono')}
          error={Boolean(errores.telefono)}
          helperText={errores.telefono || 'Celular o fijo, sin indicativo.'}
          slotProps={{ htmlInput: { inputMode: 'tel', maxLength: 14 } }}
        />
      </div>

      {errorServidor && (
        <Alert severity="error" className="ficha__alerta">
          {errorServidor}
        </Alert>
      )}

      <div className="ficha__enviar">
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={guardando}
          startIcon={guardando ? <CircularProgress size={18} color="inherit" /> : null}
        >
          {guardando ? 'Guardando…' : edicion ? 'Guardar cambios' : 'Inscribirme'}
        </Button>
        <p>Podrás corregir o anular tu inscripción en la lista de abajo.</p>
      </div>
    </form>
  );
};

const FichaInscripcion = ({
  talleres,
  cargandoTalleres,
  inscripciones,
  tallerSeleccionadoId,
  onTallerChange,
  inscripcionEnEdicion,
  onFinEdicion,
  onVerInscripciones,
}) => {
  const [confirmacion, setConfirmacion] = useState(null);
  const [aviso, setAviso] = useState('');

  const taller = talleres.find((t) => t.id === tallerSeleccionadoId) ?? null;

  const alGuardar = (datos, eraEdicion) => {
    if (eraEdicion) {
      setAviso('Cambios guardados.');
      onFinEdicion();
    } else {
      setConfirmacion(datos);
    }
  };

  const nuevaInscripcion = () => {
    setConfirmacion(null);
    setTimeout(() => document.getElementById('campo-participante')?.focus(), 50);
  };

  return (
    <section id="inscripcion" className="seccion ficha" aria-labelledby="inscripcion-titulo">
      <h2 id="inscripcion-titulo" className="seccion__titulo">
        Inscripción. <span>{inscripcionEnEdicion ? 'Corrige lo que necesites.' : 'Aparta tu cupo.'}</span>
      </h2>

      <div className="ficha__cuerpo">
        <aside className={`ficha__resumen ${taller ? 'is-lleno' : ''}`} aria-live="polite">
          {taller ? (
            <div key={taller.id} className="ficha__resumen-contenido">
              <h3>{taller.titulo}</h3>
              <p>con {taller.instructor}</p>
              <SemanaHorario horario={taller.Horario} grande />
              <p className="ficha__resumen-horario">{taller.Horario || 'Horario por confirmar'}</p>
            </div>
          ) : (
            <div className="ficha__resumen-contenido">
              <h3>Elige un taller.</h3>
              <p>
                Búscalo en el formulario o pulsa «Inscribirme» en cualquier taller del catálogo. Aquí verás sus días y
                su horario.
              </p>
              <SemanaHorario horario="" grande />
              <p className="ficha__resumen-pendiente">Horario por confirmar</p>
            </div>
          )}
        </aside>

        <div className="ficha__panel">
          {confirmacion && !inscripcionEnEdicion ? (
            <div className="ficha__exito" role="status">
              <span className="ficha__exito-icono">
                <IconoCheck width={30} height={30} />
              </span>
              <h3>Inscripción registrada.</h3>
              <p>
                La inscripción de {confirmacion.participante} en <strong>{confirmacion.tallerTitulo}</strong>, con{' '}
                {confirmacion.instructor}, ya aparece en la lista de inscripciones.
              </p>
              <div className="ficha__exito-acciones">
                <Button variant="contained" onClick={nuevaInscripcion}>
                  Inscribir a otra persona
                </Button>
                <button type="button" className="enlace-flecha" onClick={onVerInscripciones}>
                  Ver inscripciones
                </button>
              </div>
            </div>
          ) : (
            <Formulario
              key={inscripcionEnEdicion?.id ?? 'nueva'}
              talleres={talleres}
              cargandoTalleres={cargandoTalleres}
              inscripciones={inscripciones}
              taller={taller}
              onTallerChange={onTallerChange}
              edicion={inscripcionEnEdicion}
              onFinEdicion={onFinEdicion}
              onGuardado={alGuardar}
            />
          )}
        </div>
      </div>

      <Snackbar open={Boolean(aviso)} autoHideDuration={3500} onClose={() => setAviso('')}>
        <Alert severity="success" variant="filled" onClose={() => setAviso('')}>
          {aviso}
        </Alert>
      </Snackbar>
    </section>
  );
};

export default FichaInscripcion;
