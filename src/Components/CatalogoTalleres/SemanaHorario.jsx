import { DIAS, diasDelHorario } from '../../utils/horario';
import './CatalogoTalleres.css';

// Dibuja la semana y resalta los días que aparecen en el texto del horario.
const SemanaHorario = ({ horario, grande = false }) => {
  const activos = diasDelHorario(horario);
  const nombres = DIAS.filter((d) => activos.has(d.id)).map((d) => d.nombre);

  return (
    <ol
      className={`semana ${grande ? 'semana--grande' : ''}`}
      aria-label={nombres.length ? `Días: ${nombres.join(', ')}` : 'Días sin especificar'}
    >
      {DIAS.map((d, i) => (
        <li
          key={d.id}
          className={activos.has(d.id) ? 'is-activo' : ''}
          style={{ '--i': i }}
          aria-hidden="true"
          title={d.nombre}
        >
          {grande ? d.nombre.slice(0, 3) : d.corto}
        </li>
      ))}
    </ol>
  );
};

export default SemanaHorario;
