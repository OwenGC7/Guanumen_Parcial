// Utilidades para interpretar el campo de texto "Horario" de cada taller.
// El texto es libre (lo escribe Bienestar en Firestore), así que se lee con tolerancia.

export const DIAS = [
  { id: 'lun', corto: 'L', nombre: 'Lunes', patron: /\blun(es)?\b/ },
  { id: 'mar', corto: 'M', nombre: 'Martes', patron: /\bmar(tes)?\b/ },
  { id: 'mie', corto: 'X', nombre: 'Miércoles', patron: /\bmi[eé](rcoles)?\b/ },
  { id: 'jue', corto: 'J', nombre: 'Jueves', patron: /\bjue(ves)?\b/ },
  { id: 'vie', corto: 'V', nombre: 'Viernes', patron: /\bvie(rnes)?\b/ },
  { id: 'sab', corto: 'S', nombre: 'Sábado', patron: /\bs[aá]b(ado)?\b/ },
  { id: 'dom', corto: 'D', nombre: 'Domingo', patron: /\bdom(ingo)?\b/ },
];

const quitarTildes = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

export function diasDelHorario(horario = '') {
  const texto = quitarTildes(String(horario).toLowerCase());
  const encontrados = new Set(DIAS.filter((d) => d.patron.test(texto)).map((d) => d.id));

  // Rangos como "lunes a viernes"
  const rango = texto.match(/\b(lun|mar|mie|jue|vie|sab|dom)[a-z]*\s+a\s+(lun|mar|mie|jue|vie|sab|dom)[a-z]*/);
  if (rango) {
    const ids = DIAS.map((d) => d.id);
    const inicio = ids.indexOf(rango[1]);
    const fin = ids.indexOf(rango[2]);
    if (inicio > -1 && fin >= inicio) ids.slice(inicio, fin + 1).forEach((id) => encontrados.add(id));
  }
  return encontrados;
}

// Devuelve la hora de inicio en formato 24 h (número) o null si no se reconoce.
export function horaDeInicio(horario = '') {
  const texto = quitarTildes(String(horario).toLowerCase()).replace(/\s+/g, ' ');
  const m = texto.match(/(\d{1,2})(?::(\d{2}))?\s*(a\.?\s?m\.?|p\.?\s?m\.?|h\b)?/);
  if (!m) return null;
  let hora = Number(m[1]);
  const sufijo = (m[3] || '').replace(/[.\s]/g, '');
  if (hora > 23) return null;
  if (sufijo === 'pm' && hora < 12) hora += 12;
  if (sufijo === 'am' && hora === 12) hora = 0;
  // Sin a. m./p. m., una hora de 1 a 6 casi siempre es de la tarde en un horario universitario.
  if (!sufijo && hora >= 1 && hora <= 6) hora += 12;
  return hora + (m[2] ? Number(m[2]) / 60 : 0);
}

export const JORNADAS = ['Mañana', 'Tarde', 'Noche'];

export function jornadaDelHorario(horario = '') {
  const hora = horaDeInicio(horario);
  if (hora === null) return null;
  if (hora < 12) return 'Mañana';
  if (hora < 18) return 'Tarde';
  return 'Noche';
}
