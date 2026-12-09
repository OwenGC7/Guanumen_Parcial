const formatoLargo = new Intl.DateTimeFormat('es-CO', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
const formatoCorto = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
});
const relativo = new Intl.RelativeTimeFormat('es', { numeric: 'auto' });

export const fechaDeHoy = () => {
  const texto = formatoLargo.format(new Date());
  return texto.charAt(0).toUpperCase() + texto.slice(1);
};

export function fechaRegistro(fecha) {
  if (!fecha) return 'Ahora';
  const minutos = Math.round((fecha.getTime() - Date.now()) / 60000);
  if (Math.abs(minutos) < 1) return 'Hace un momento';
  if (Math.abs(minutos) < 60) return relativo.format(minutos, 'minute');
  if (Math.abs(minutos) < 60 * 24) return relativo.format(Math.round(minutos / 60), 'hour');
  return formatoCorto.format(fecha);
}
