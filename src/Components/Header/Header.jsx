import { useEffect, useState } from 'react';
import IconButton from '@mui/material/IconButton';
import Button from '@mui/material/Button';
import { IconoCerrar, IconoMenu } from '../../utils/iconos';
import './Header.css';

const ENLACES = [
  { href: '#talleres', texto: 'Talleres' },
  { href: '#inscripcion', texto: 'Inscripción' },
  { href: '#inscripciones', texto: 'Inscripciones' },
];

const Header = () => {
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState('');
  const [conSombra, setConSombra] = useState(false);

  // Marca la sección visible en la barra y añade la línea inferior al desplazarse
  useEffect(() => {
    const alDesplazar = () => setConSombra(window.scrollY > 8);
    alDesplazar();
    window.addEventListener('scroll', alDesplazar, { passive: true });

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setActivo(`#${e.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    const buscarSecciones = () =>
      ENLACES.forEach(({ href }) => {
        const el = document.querySelector(href);
        if (el) observador.observe(el);
      });
    buscarSecciones();
    const reintento = setTimeout(buscarSecciones, 500);

    return () => {
      window.removeEventListener('scroll', alDesplazar);
      observador.disconnect();
      clearTimeout(reintento);
    };
  }, []);

  useEffect(() => {
    const alTeclear = (e) => e.key === 'Escape' && setAbierto(false);
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  }, []);

  return (
    <header className={`header ${conSombra ? 'header--borde' : ''} ${abierto ? 'header--abierto' : ''}`}>
      <nav className="header__barra" aria-label="Principal">
        <a href="#inicio" className="header__marca" onClick={() => setAbierto(false)}>
          <svg className="header__sello" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="8" />
            <path d="M9 9v8.2c0 4 2.8 6.8 7 6.8s7-2.8 7-6.8V9" />
          </svg>
          <span>Bienestar U</span>
        </a>

        <ul className="header__enlaces">
          {ENLACES.map(({ href, texto }) => (
            <li key={href}>
              <a href={href} className={activo === href ? 'is-activo' : ''} aria-current={activo === href ? 'location' : undefined}>
                {texto}
              </a>
            </li>
          ))}
        </ul>

        <div className="header__acciones">
          <Button href="#inscripcion" variant="contained" size="small" className="header__cta">
            Inscribirme
          </Button>
          <IconButton
            className="header__menu"
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            onClick={() => setAbierto((v) => !v)}
          >
            {abierto ? <IconoCerrar /> : <IconoMenu />}
          </IconButton>
        </div>
      </nav>

      <div id="menu-movil" className="header__panel" hidden={!abierto}>
        <ul>
          {ENLACES.map(({ href, texto }, i) => (
            <li key={href} style={{ '--i': i }}>
              <a href={href} onClick={() => setAbierto(false)}>{texto}</a>
            </li>
          ))}
        </ul>
        <p>Universidad de la Amazonia · proyecto académico no oficial</p>
      </div>
    </header>
  );
};

export default Header;
